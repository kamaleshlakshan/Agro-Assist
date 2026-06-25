const axios = require('axios');
const Crop = require('../models/Crop');

exports.analyzeImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const { cropId } = req.body;

    const fs = require('fs');
    const path = require('path');
    const filePath = req.file.path;
    const fileBuffer = fs.readFileSync(filePath);

    const FormData = require('form-data');
    const formData = new FormData();
    formData.append('file', fileBuffer, req.file.filename);

    try {
      const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
      console.log('Sending request to AI service:', aiServiceUrl);
      
      const response = await axios.post(`${aiServiceUrl}/predict`, formData, {
        headers: formData.getHeaders(),
        timeout: 30000
      });

      console.log('AI Service Response:', JSON.stringify(response.data).substring(0, 200));

      // Handle new advanced response format
      const aiResult = response.data;
      
      if (!aiResult || !aiResult.disease) {
        throw new Error('Invalid AI service response format');
      }
      
      const disease = aiResult.disease || {};
      const treatment = aiResult.treatment || {};

      if (cropId) {
        const userId = req.userId;
        const crop = await Crop.findOne({ _id: cropId, userId });

        if (crop) {
          crop.imageUrl = `/uploads/${req.file.filename}`;
          crop.diseaseStatus = (disease.name && disease.name.toLowerCase().includes('healthy')) ? 'healthy' : 'diseased';
          crop.analysisData = {
            diseaseName: disease.name,
            severity: disease.severity_score,
            severityLevel: disease.severity_level,
            symptoms: aiResult.symptoms,
            treatment: treatment,
            environmentalRisks: aiResult.environmental_risks || [],
            associatedPests: aiResult.associated_pests || [],
            analyzedAt: new Date()
          };
          await crop.save();
        }
      }

      fs.unlinkSync(filePath);

      return res.status(200).json({
        success: true,
        message: 'Advanced AI analysis completed successfully',
        analysis: {
          disease: disease.name,
          diseaseName: disease.name,
          type: disease.type,
          severity: disease.severity_score,
          severityLevel: disease.severity_level,
          symptoms: aiResult.symptoms,
          affectedArea: aiResult.affected_area,
          recommendation: aiResult.recommendation,
          treatment: {
            immediate: treatment.immediate_actions,
            prevention: treatment.prevention_measures,
            timeline: treatment.timeline,
            progression: treatment.progression
          },
          analyzedMetrics: {
            colorHealth: aiResult.analysis?.color_health,
            lesionDetection: aiResult.analysis?.lesion_detection,
            textureAnalysis: aiResult.analysis?.texture_analysis
          },
          environmentalRisks: aiResult.environmental_risks,
          associatedPests: aiResult.associated_pests,
          suitableCrops: aiResult.suitable_crops,
          imageUrl: `/uploads/${req.file.filename}`,
          timestamp: new Date().toISOString(),
          modelInfo: aiResult.application_type
        }
      });
    } catch (aiError) {
      console.error('AI service error:', aiError.message);

      if (cropId) {
        const userId = req.userId;
        const crop = await Crop.findOne({ _id: cropId, userId });
        if (crop) {
          crop.imageUrl = `/uploads/${req.file.filename}`;
          crop.diseaseStatus = 'unknown';
          await crop.save();
        }
      }

      return res.status(200).json({
        success: true,
        message: 'Image uploaded. AI analysis unavailable, but image has been saved.',
        analysis: {
          diseaseName: null,
          confidence: null,
          recommendation: 'Please ensure the AI service is running.',
          imageUrl: `/uploads/${req.file.filename}`,
          timestamp: new Date().toISOString()
        }
      });
    }
  } catch (error) {
    if (req.file) {
      const fs = require('fs');
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {
        console.error('Error deleting file:', e);
      }
    }

    console.error('Analyze image error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error analyzing image',
      error: error.message
    });
  }
};

exports.getAnalysisHistory = async (req, res) => {
  try {
    const userId = req.userId;

    const crops = await Crop.find({
      userId,
      imageUrl: { $ne: null }
    }).sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: crops.length,
      history: crops
    });
  } catch (error) {
    console.error('Get history error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching analysis history',
      error: error.message
    });
  }
};
