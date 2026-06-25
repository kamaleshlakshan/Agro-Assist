import React, { useState } from 'react';
import { aiAPI, cropAPI } from '../services/api';
import { toast } from 'react-toastify';
import '../styles/aiScanner.css';

const AIScanner = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [crops, setCrops] = useState([]);
  const [selectedCropId, setSelectedCropId] = useState('');
  const [expandedSections, setExpandedSections] = useState({});

  React.useEffect(() => {
    const fetchCrops = async () => {
      try {
        const response = await cropAPI.getAllCrops();
        setCrops(response.data.crops);
      } catch (error) {
        console.error('Failed to load crops');
      }
    };
    fetchCrops();
  }, []);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      toast.error('Please select an image first');
      return;
    }

    setLoading(true);
    try {
      const response = await aiAPI.analyzeImage(selectedImage, selectedCropId || null);
      setAnalysis(response.data.analysis);
      setExpandedSections({});
      toast.success('✅ Analysis complete!');
    } catch (error) {
      toast.error('Failed to analyze image. Please try again.');
      console.error('Analysis error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setAnalysis(null);
    setExpandedSections({});
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getSeverityColor = (severity) => {
    if (severity >= 8) return '#d32f2f'; // Red
    if (severity >= 6) return '#f57c00'; // Orange
    if (severity >= 3) return '#fbc02d'; // Yellow
    return '#388e3c'; // Green
  };

  return (
    <div className="container">
      <div className="scanner-header">
        <h1>🔍 Advanced Plant Disease Scanner</h1>
        <p>Upload a plant image to detect diseases and get comprehensive treatment recommendations</p>
      </div>

      <div className="scanner-layout">
        <div className="card upload-section">
          <h2>📸 Upload Plant Image</h2>

          <div className="image-upload-zone">
            {imagePreview ? (
              <div className="image-preview-container">
                <img src={imagePreview} alt="Preview" className="preview-image" />
                <button className="btn-danger btn-small" onClick={handleClear}>
                  Clear
                </button>
              </div>
            ) : (
              <div className="upload-placeholder">
                <p>📸</p>
                <p>Click to upload or drag and drop</p>
                <p className="upload-hint">PNG, JPG, GIF up to 5MB</p>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="file-input"
              id="image-input"
            />
            <label htmlFor="image-input" className="file-label">
              {imagePreview ? 'Change Image' : 'Select Image'}
            </label>
          </div>

          <div className="form-group">
            <label>Associate with Crop (Optional)</label>
            <select
              value={selectedCropId}
              onChange={(e) => setSelectedCropId(e.target.value)}
            >
              <option value="">No crop selected</option>
              {crops.map((crop) => (
                <option key={crop._id} value={crop._id}>
                  {crop.cropName} (Area: {crop.area} sq.m)
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn-primary btn-large"
            onClick={handleAnalyze}
            disabled={!selectedImage || loading}
          >
            {loading ? '🔄 Analyzing...' : '🧪 Analyze Image'}
          </button>
        </div>

        {analysis && (
          <div className="card results-section">
            <h2>📊 Detailed Analysis Results</h2>

            {/* Disease Overview */}
            <div className="result-section overview-section">
              <div className="section-header" onClick={() => toggleSection('overview')}>
                <h3>🦠 Disease Overview</h3>
                <span className="toggle-icon">{expandedSections.overview ? '▼' : '▶'}</span>
              </div>
              {expandedSections.overview && (
                <div className="section-content">
                  <div className="disease-card">
                    <h4>Disease Name</h4>
                    <p className="disease-name">{analysis.disease}</p>

                    <div className="two-column">
                      <div className="info-box">
                        <h4>Severity Score</h4>
                        <div className="severity-meter">
                          <div
                            className="severity-bar"
                            style={{
                              width: `${(analysis.severity / 10) * 100}%`,
                              backgroundColor: getSeverityColor(analysis.severity)
                            }}
                          />
                        </div>
                        <p className="severity-value">{analysis.severity}/10</p>
                        <p className="severity-level" style={{ color: getSeverityColor(analysis.severity) }}>
                          {analysis.severityLevel}
                        </p>
                      </div>

                      <div className="info-box">
                        <h4>Type</h4>
                        <p>{analysis.type}</p>
                        <h4>Stage</h4>
                        <p>{analysis.analyzedMetrics?.stage || 'N/A'}</p>
                      </div>
                    </div>

                    <div className="info-box">
                      <h4>Symptoms</h4>
                      <ul className="symptoms-list">
                        {analysis.symptoms && analysis.symptoms.map((symptom, idx) => (
                          <li key={idx}><span>✓</span> {symptom}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="info-box recommendation-box">
                      <h4>⚠️ Recommendation</h4>
                      <p>{analysis.recommendation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* How It Was Detected - Analysis Basis */}
            <div className="result-section">
              <div className="section-header" onClick={() => toggleSection('detection')}>
                <h3>🔬 How Disease Was Detected</h3>
                <span className="toggle-icon">{expandedSections.detection ? '▼' : '▶'}</span>
              </div>
              {expandedSections.detection && (
                <div className="section-content">
                  <p className="section-info">The disease was detected using advanced image processing analysis based on:</p>

                  {/* Color Health Analysis */}
                  <div className="metric-card">
                    <h4>🎨 Color-Based Health Analysis</h4>
                    {analysis.analyzedMetrics?.colorHealth && (
                      <div className="metric-details">
                        <div className="metric-item">
                          <label>Healthy Green Ratio:</label>
                          <div className="metric-bar">
                            <div
                              className="metric-fill green"
                              style={{ width: `${analysis.analyzedMetrics.colorHealth.healthy_green_ratio * 100}%` }}
                            />
                          </div>
                          <span>{(analysis.analyzedMetrics.colorHealth.healthy_green_ratio * 100).toFixed(1)}%</span>
                        </div>
                        <div className="metric-item">
                          <label>Yellowing Ratio:</label>
                          <div className="metric-bar">
                            <div
                              className="metric-fill yellow"
                              style={{ width: `${analysis.analyzedMetrics.colorHealth.yellowing_ratio * 100}%` }}
                            />
                          </div>
                          <span>{(analysis.analyzedMetrics.colorHealth.yellowing_ratio * 100).toFixed(1)}%</span>
                        </div>
                        <div className="metric-item">
                          <label>Browning Ratio:</label>
                          <div className="metric-bar">
                            <div
                              className="metric-fill brown"
                              style={{ width: `${analysis.analyzedMetrics.colorHealth.browning_ratio * 100}%` }}
                            />
                          </div>
                          <span>{(analysis.analyzedMetrics.colorHealth.browning_ratio * 100).toFixed(1)}%</span>
                        </div>
                        <div className="metric-item">
                          <label>Color Health Score:</label>
                          <p className="metric-score">{analysis.analyzedMetrics.colorHealth.color_health_score}%</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Lesion Detection */}
                  <div className="metric-card">
                    <h4>🔍 Lesion Detection & Measurement</h4>
                    {analysis.analyzedMetrics?.lesionDetection && (
                      <div className="metric-details">
                        <div className="metric-item">
                          <label>Lesion Count:</label>
                          <p className="metric-value">{analysis.analyzedMetrics.lesionDetection.count} lesions detected</p>
                        </div>
                        <div className="metric-item">
                          <label>Affected Area:</label>
                          <div className="metric-bar">
                            <div
                              className="metric-fill red"
                              style={{ width: `${analysis.analyzedMetrics.lesionDetection.affected_area_percentage}%` }}
                            />
                          </div>
                          <span>{analysis.analyzedMetrics.lesionDetection.affected_area_percentage}%</span>
                        </div>
                        <div className="metric-item">
                          <label>Lesion Severity:</label>
                          <p className="metric-value">{analysis.analyzedMetrics.lesionDetection.severity}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Texture Analysis */}
                  <div className="metric-card">
                    <h4>📊 Texture Pattern Analysis</h4>
                    {analysis.analyzedMetrics?.textureAnalysis && (
                      <div className="metric-details">
                        <div className="metric-item">
                          <label>Texture Type:</label>
                          <p className="metric-value">{analysis.analyzedMetrics.textureAnalysis.texture_type}</p>
                        </div>
                        <div className="metric-item">
                          <label>Texture Energy:</label>
                          <p className="metric-value">{analysis.analyzedMetrics.textureAnalysis.texture_energy}</p>
                        </div>
                        <div className="metric-item">
                          <label>Texture Variance:</label>
                          <p className="metric-value">{analysis.analyzedMetrics.textureAnalysis.texture_variance}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="affected-area-box">
                    <h4>Total Affected Area: {analysis.affectedArea}</h4>
                  </div>
                </div>
              )}
            </div>

            {/* Treatment Plan */}
            <div className="result-section">
              <div className="section-header" onClick={() => toggleSection('treatment')}>
                <h3>💊 Treatment Solutions</h3>
                <span className="toggle-icon">{expandedSections.treatment ? '▼' : '▶'}</span>
              </div>
              {expandedSections.treatment && (
                <div className="section-content">
                  <div className="treatment-card">
                    <h4>⚡ Immediate Actions (First 24-48 hours)</h4>
                    <ul className="action-list">
                      {analysis.treatment?.immediate && Array.isArray(analysis.treatment.immediate) && 
                        analysis.treatment.immediate.map((action, idx) => (
                          <li key={idx}>
                            <span className="action-number">{idx + 1}</span>
                            <span className="action-text">{action}</span>
                          </li>
                        ))
                      }
                    </ul>

                    <h4>🛡️ Prevention Measures</h4>
                    <ul className="action-list">
                      {analysis.treatment?.prevention && Array.isArray(analysis.treatment.prevention) && 
                        analysis.treatment.prevention.map((measure, idx) => (
                          <li key={idx}>
                            <span className="action-number">P{idx + 1}</span>
                            <span className="action-text">{measure}</span>
                          </li>
                        ))
                      }
                    </ul>

                    <h4>📅 Treatment Timeline</h4>
                    <p className="timeline-text">{analysis.treatment?.timeline}</p>

                    <h4>📈 Week-by-Week Recovery Plan</h4>
                    <div className="timeline-list">
                      {analysis.treatment?.progression && Array.isArray(analysis.treatment.progression) && 
                        analysis.treatment.progression.map((week, idx) => (
                          <div key={idx} className="timeline-item">
                            <span className="week-badge">Week {week.week}</span>
                            <div className="week-details">
                              <p><strong>Action:</strong> {week.action}</p>
                              <p><strong>Expected:</strong> {week.expected_improvement}</p>
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Environmental Risks */}
            <div className="result-section">
              <div className="section-header" onClick={() => toggleSection('environment')}>
                <h3>🌍 Environmental Risk Factors</h3>
                <span className="toggle-icon">{expandedSections.environment ? '▼' : '▶'}</span>
              </div>
              {expandedSections.environment && (
                <div className="section-content">
                  {analysis.environmentalRisks && analysis.environmentalRisks.length > 0 ? (
                    <div className="risks-list">
                      {analysis.environmentalRisks.map((risk, idx) => (
                        <div key={idx} className={`risk-card risk-${risk.risk_level.toLowerCase()}`}>
                          <h4>{risk.factor}</h4>
                          <p><strong>Risk Level:</strong> <span className="risk-level">{risk.risk_level}</span></p>
                          <p><strong>Action Required:</strong> {risk.action}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No significant environmental risks detected.</p>
                  )}

                  <div className="optimal-conditions">
                    <h4>🌡️ Optimal Environmental Conditions</h4>
                    {analysis.environmentalConditions && (
                      <ul className="conditions-list">
                        <li><strong>Temperature:</strong> {analysis.environmentalConditions.temperature || 'N/A'}</li>
                        <li><strong>Humidity:</strong> {analysis.environmentalConditions.humidity || 'N/A'}</li>
                        <li><strong>Light:</strong> {analysis.environmentalConditions.light || 'N/A'}</li>
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Associated Pests */}
            <div className="result-section">
              <div className="section-header" onClick={() => toggleSection('pests')}>
                <h3>🐛 Associated Pests</h3>
                <span className="toggle-icon">{expandedSections.pests ? '▼' : '▶'}</span>
              </div>
              {expandedSections.pests && (
                <div className="section-content">
                  {analysis.associatedPests && analysis.associatedPests.length > 0 ? (
                    <div className="pests-list">
                      {analysis.associatedPests.map((pest, idx) => (
                        <div key={idx} className="pest-card">
                          <h4>🐛 {pest.name}</h4>
                          <p><strong>Treatment Options:</strong></p>
                          <ul className="treatment-options">
                            {Array.isArray(pest.treatment) && pest.treatment.map((treatment, tidx) => (
                              <li key={tidx}>{treatment}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No associated pests detected for this disease.</p>
                  )}
                </div>
              )}
            </div>

            {/* Uploaded Image */}
            {analysis.imageUrl && (
              <div className="result-section">
                <div className="section-header" onClick={() => toggleSection('image')}>
                  <h3>📷 Analyzed Image</h3>
                  <span className="toggle-icon">{expandedSections.image ? '▼' : '▶'}</span>
                </div>
                {expandedSections.image && (
                  <div className="section-content">
                    <img
                      src={`http://localhost:5000${analysis.imageUrl}`}
                      alt="Analyzed"
                      className="analyzed-image"
                    />
                  </div>
                )}
              </div>
            )}

            <p className="result-timestamp">
              ⏰ Analyzed: {new Date(analysis.timestamp).toLocaleString()}
            </p>

            <button className="btn-secondary" onClick={handleClear}>
              🔄 Analyze Another Image
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIScanner;
