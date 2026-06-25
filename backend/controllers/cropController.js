const Crop = require('../models/Crop');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

exports.createCrop = async (req, res) => {
  try {
    const { cropName, area, plantingDate, notes } = req.body;
    const userId = req.userId;

    if (!cropName || !area || !plantingDate) {
      return res.status(400).json({
        success: false,
        message: 'Crop name, area, and planting date are required'
      });
    }

    const crop = new Crop({
      cropName,
      area: parseFloat(area),
      plantingDate: new Date(plantingDate),
      notes: notes || '',
      userId
    });

    await crop.save();

    return res.status(201).json({
      success: true,
      message: 'Crop created successfully',
      crop
    });
  } catch (error) {
    console.error('Create crop error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error creating crop',
      error: error.message
    });
  }
};

exports.getAllCrops = async (req, res) => {
  try {
    const userId = req.userId;

    const crops = await Crop.find({ userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: crops.length,
      crops
    });
  } catch (error) {
    console.error('Get crops error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching crops',
      error: error.message
    });
  }
};

exports.getCropById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const crop = await Crop.findOne({ _id: id, userId });

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    return res.status(200).json({
      success: true,
      crop
    });
  } catch (error) {
    console.error('Get crop error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching crop',
      error: error.message
    });
  }
};

exports.updateCrop = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const { cropName, area, plantingDate, notes } = req.body;

    let crop = await Crop.findOne({ _id: id, userId });

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    if (cropName) crop.cropName = cropName;
    if (area) crop.area = parseFloat(area);
    if (plantingDate) crop.plantingDate = new Date(plantingDate);
    if (notes !== undefined) crop.notes = notes;
    crop.updatedAt = Date.now();

    await crop.save();

    return res.status(200).json({
      success: true,
      message: 'Crop updated successfully',
      crop
    });
  } catch (error) {
    console.error('Update crop error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error updating crop',
      error: error.message
    });
  }
};

exports.deleteCrop = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const crop = await Crop.findOne({ _id: id, userId });

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    if (crop.imageUrl) {
      const imagePath = path.join(__dirname, '../uploads', path.basename(crop.imageUrl));
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Crop.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: 'Crop deleted successfully'
    });
  } catch (error) {
    console.error('Delete crop error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error deleting crop',
      error: error.message
    });
  }
};

exports.getCropSummary = async (req, res) => {
  try {
    const userId = req.userId;

    const totalCrops = await Crop.countDocuments({ userId });
    const healthyCrops = await Crop.countDocuments({ userId, diseaseStatus: 'healthy' });
    const diseasedCrops = await Crop.countDocuments({ userId, diseaseStatus: 'diseased' });
    const unknownCrops = await Crop.countDocuments({ userId, diseaseStatus: 'unknown' });
    
    const totalArea = await Crop.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: null, total: { $sum: '$area' } } }
    ]);

    return res.status(200).json({
      success: true,
      summary: {
        totalCrops,
        healthyCrops,
        diseasedCrops,
        unknownCrops,
        totalArea: totalArea.length > 0 ? totalArea[0].total : 0
      }
    });
  } catch (error) {
    console.error('Get summary error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error getting summary',
      error: error.message
    });
  }
};
