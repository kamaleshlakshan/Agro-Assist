import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { cropAPI, reminderAPI } from '../services/api';
import { toast } from 'react-toastify';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [upcomingReminders, setUpcomingReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'admin') {
      navigate('/admin');
      return;
    }

    const fetchData = async () => {
      try {
        const summaryResponse = await cropAPI.getCropSummary();
        setSummary(summaryResponse.data.summary);

        const remindersResponse = await reminderAPI.getAllReminders();
        console.log('Reminders fetched:', remindersResponse.data);
        setUpcomingReminders(remindersResponse.data.reminders.slice(0, 5));
      } catch (error) {
        console.error('Dashboard error:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}! 👋</h1>
        <p>Here's your farm overview</p>
      </div>

      <div className="grid">
        <div className="stat-card">
          <div className="stat-icon">🌾</div>
          <h3>Total Crops</h3>
          <p className="stat-value">{summary?.totalCrops || 0}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <h3>Healthy Crops</h3>
          <p className="stat-value">{summary?.healthyCrops || 0}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔴</div>
          <h3>Diseased Crops</h3>
          <p className="stat-value">{summary?.diseasedCrops || 0}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📐</div>
          <h3>Total Area</h3>
          <p className="stat-value">{summary?.totalArea?.toFixed(2) || 0} sq.m</p>
        </div>
      </div>

      <div className="card">
        <h2>Upcoming Reminders</h2>
        {upcomingReminders.length > 0 ? (
          <div className="reminders-list">
            {upcomingReminders.map((reminder) => (
              <div key={reminder._id} className="reminder-item">
                <div className="reminder-icon">
                  {reminder.reminderType === 'irrigation' && '💧'}
                  {reminder.reminderType === 'fertilizer' && '🌱'}
                  {reminder.reminderType === 'pesticide' && '🛡️'}
                  {reminder.reminderType === 'other' && '⏰'}
                </div>
                <div className="reminder-details">
                  <h3>{reminder.cropName}</h3>
                  <p>{reminder.reminderType}: {new Date(reminder.date).toLocaleDateString()}</p>
                  {reminder.notes && <p className="reminder-notes">{reminder.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No upcoming reminders. Create one to stay organized!</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
