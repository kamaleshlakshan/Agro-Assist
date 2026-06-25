import React, { useState, useEffect } from 'react';
import { reminderAPI } from '../services/api';
import { toast } from 'react-toastify';
import '../styles/reminders.css';

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [formData, setFormData] = useState({
    cropName: '',
    reminderType: 'irrigation',
    date: '',
    notes: ''
  });

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const response = await reminderAPI.getAllReminders();
      setReminders(response.data.reminders);
    } catch (error) {
      toast.error('Failed to load reminders');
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

    if (!formData.cropName || !formData.date) {
      toast.error('Crop name and date are required');
      return;
    }

    try {
      if (editingId) {
        await reminderAPI.updateReminder(editingId, formData);
        toast.success('Reminder updated');
      } else {
        await reminderAPI.createReminder(formData);
        toast.success('Reminder created');
      }

      fetchReminders();
      setShowForm(false);
      setEditingId(null);
      setFormData({ cropName: '', reminderType: 'irrigation', date: '', notes: '' });
    } catch (error) {
      toast.error('Failed to save reminder');
    }
  };

  const handleEdit = (reminder) => {
    setFormData({
      cropName: reminder.cropName,
      reminderType: reminder.reminderType,
      date: reminder.date.split('T')[0],
      notes: reminder.notes
    });
    setEditingId(reminder._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this reminder?')) {
      try {
        await reminderAPI.deleteReminder(id);
        toast.success('Reminder deleted');
        fetchReminders();
      } catch (error) {
        toast.error('Failed to delete reminder');
      }
    }
  };

  const handleComplete = async (id) => {
    try {
      await reminderAPI.completeReminder(id);
      toast.success('Reminder marked complete');
      fetchReminders();
    } catch (error) {
      toast.error('Failed to update reminder');
    }
  };

  const getIcon = (type) => {
    const icons = {
      irrigation: '💧',
      fertilizer: '🌱',
      pesticide: '🛡️',
      other: '⏰'
    };
    return icons[type] || '⏰';
  };

  const filteredReminders = reminders.filter(r => {
    if (filter === 'completed') return r.completed;
    if (filter === 'pending') return !r.completed;
    return true;
  });

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>📅 Reminders</h1>
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Reminder'}
        </button>
      </div>

      {showForm && (
        <div className="card form-card">
          <h2>{editingId ? 'Edit Reminder' : 'Create Reminder'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Crop Name *</label>
                <input
                  type="text"
                  name="cropName"
                  value={formData.cropName}
                  onChange={handleChange}
                  placeholder="e.g., Tomato, Rice"
                  required
                />
              </div>

              <div className="form-group">
                <label>Reminder Type *</label>
                <select
                  name="reminderType"
                  value={formData.reminderType}
                  onChange={handleChange}
                  required
                >
                  <option value="irrigation">💧 Irrigation</option>
                  <option value="fertilizer">🌱 Fertilizer</option>
                  <option value="pesticide">🛡️ Pesticide</option>
                  <option value="other">⏰ Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Due Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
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
                  placeholder="Add reminder details"
                  rows="3"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Create'} Reminder
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({ cropName: '', reminderType: 'irrigation', date: '', notes: '' });
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="filter-buttons">
        <button
          className={filter === 'all' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setFilter('all')}
        >
          All ({reminders.length})
        </button>
        <button
          className={filter === 'pending' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setFilter('pending')}
        >
          Pending ({reminders.filter(r => !r.completed).length})
        </button>
        <button
          className={filter === 'completed' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setFilter('completed')}
        >
          Completed ({reminders.filter(r => r.completed).length})
        </button>
      </div>

      {filteredReminders.length > 0 ? (
        <div className="reminders-list-full">
          {filteredReminders.map((reminder) => (
            <div
              key={reminder._id}
              className={`reminder-item-full ${reminder.completed ? 'completed' : ''}`}
            >
              <div className="reminder-left">
                <span className="reminder-icon">{getIcon(reminder.reminderType)}</span>
                <div className="reminder-info">
                  <h3>{reminder.cropName}</h3>
                  <p className="reminder-type">{reminder.reminderType}</p>
                  <p className="reminder-date">
                    📅 {new Date(reminder.date).toLocaleDateString()}
                  </p>
                  {reminder.notes && <p className="reminder-notes">{reminder.notes}</p>}
                </div>
              </div>

              <div className="reminder-actions">
                {!reminder.completed && (
                  <button
                    className="btn-success"
                    onClick={() => handleComplete(reminder._id)}
                  >
                    Complete
                  </button>
                )}
                <button
                  className="btn-secondary"
                  onClick={() => handleEdit(reminder)}
                >
                  Edit
                </button>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(reminder._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No reminders found. Create one to get started!</p>
        </div>
      )}
    </div>
  );
};

export default Reminders;
