import React, { useState, useEffect } from 'react';
import { cropAPI } from '../services/api';
import { toast } from 'react-toastify';
import '../styles/cropManager.css';

const CropManager = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    cropName: '',
    area: '',
    plantingDate: '',
    notes: ''
  });

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      const response = await cropAPI.getAllCrops();
      setCrops(response.data.crops);
    } catch (error) {
      toast.error('Failed to load crops');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.cropName || !formData.area || !formData.plantingDate) {
      toast.error('All fields are required');
      return;
    }

    try {
      if (editingId) {
        await cropAPI.updateCrop(editingId, formData);
        toast.success('Crop updated successfully');
      } else {
        await cropAPI.createCrop(formData);
        toast.success('Crop added successfully');
      }

      await fetchCrops();
      setShowForm(false);
      setEditingId(null);
      setFormData({ cropName: '', area: '', plantingDate: '', notes: '' });
    } catch (error) {
      toast.error('Failed to save crop');
    }
  };

  const handleEdit = (crop) => {
    setFormData({
      cropName: crop.cropName,
      area: crop.area,
      plantingDate: crop.plantingDate.split('T')[0],
      notes: crop.notes
    });
    setEditingId(crop._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this crop?')) {
      try {
        await cropAPI.deleteCrop(id);
        toast.success('Crop deleted successfully');
        fetchCrops();
      } catch (error) {
        toast.error('Failed to delete crop');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ cropName: '', area: '', plantingDate: '', notes: '' });
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>🌾 Crop Manager</h1>
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add New Crop'}
        </button>
      </div>

      {showForm && (
        <div className="card form-card">
          <h2>{editingId ? 'Edit Crop' : 'Add New Crop'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Crop Name *</label>
                <input
                  type="text"
                  name="cropName"
                  value={formData.cropName}
                  onChange={handleChange}
                  placeholder="e.g., Tomato, Rice, Wheat"
                  required
                />
              </div>

              <div className="form-group">
                <label>Area (sq.m) *</label>
                <input
                  type="number"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="Area in square meters"
                  required
                  step="0.01"
                />
              </div>

              <div className="form-group">
                <label>Planting Date *</label>
                <input
                  type="date"
                  name="plantingDate"
                  value={formData.plantingDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group form-full">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add any notes about this crop"
                  rows="3"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update Crop' : 'Add Crop'}
              </button>
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {crops.length > 0 ? (
        <div className="crops-grid">
          {crops.map((crop) => (
            <div key={crop._id} className="crop-card">
              <div className="crop-header">
                <h3>{crop.cropName}</h3>
                <span className={`status-badge ${crop.diseaseStatus}`}>
                  {crop.diseaseStatus === 'healthy' && '✅ Healthy'}
                  {crop.diseaseStatus === 'diseased' && '⚠️ Diseased'}
                  {crop.diseaseStatus === 'unknown' && '❓ Unknown'}
                </span>
              </div>

              <div className="crop-details">
                <p><strong>Area:</strong> {crop.area} sq.m</p>
                <p><strong>Planted:</strong> {new Date(crop.plantingDate).toLocaleDateString()}</p>
                {crop.notes && <p><strong>Notes:</strong> {crop.notes}</p>}
              </div>

              <div className="crop-actions">
                <button
                  className="btn-secondary"
                  onClick={() => handleEdit(crop)}
                >
                  Edit
                </button>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(crop._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No crops added yet. Start by adding your first crop!</p>
        </div>
      )}
    </div>
  );
};

export default CropManager;
