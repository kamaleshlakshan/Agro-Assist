const Reminder = require('../models/Reminder');

exports.createReminder = async (req, res) => {
  try {
    const { cropName, reminderType, date, notes } = req.body;
    const userId = req.userId;

    if (!cropName || !reminderType || !date) {
      return res.status(400).json({
        success: false,
        message: 'Crop name, reminder type, and date are required'
      });
    }

    const reminder = new Reminder({
      cropName,
      reminderType,
      date: new Date(date),
      notes: notes || '',
      userId
    });

    await reminder.save();

    return res.status(201).json({
      success: true,
      message: 'Reminder created successfully',
      reminder
    });
  } catch (error) {
    console.error('Create reminder error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error creating reminder',
      error: error.message
    });
  }
};

exports.getAllReminders = async (req, res) => {
  try {
    const userId = req.userId;
    const { completed } = req.query;

    let query = { userId };
    if (completed !== undefined) {
      query.completed = completed === 'true';
    }

    const reminders = await Reminder.find(query).sort({ date: 1 });

    return res.status(200).json({
      success: true,
      count: reminders.length,
      reminders
    });
  } catch (error) {
    console.error('Get reminders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching reminders',
      error: error.message
    });
  }
};

exports.getUpcomingReminders = async (req, res) => {
  try {
    const userId = req.userId;
    const days = parseInt(req.query.days) || 7;

    const now = new Date();
    const startDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const endDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + days, 23, 59, 59, 999));

    console.log('getUpcomingReminders - userId:', userId);
    console.log('getUpcomingReminders - startDate:', startDate);
    console.log('getUpcomingReminders - endDate:', endDate);

    // Debug: check total reminders for user
    const allReminders = await Reminder.find({ userId });
    console.log('All reminders for user:', allReminders.length);
    console.log('All reminders:', allReminders.map(r => ({ date: r.date, completed: r.completed })));

    const reminders = await Reminder.find({
      userId
      // completed: false
    }).sort({ date: 1 });

    console.log('getUpcomingReminders - found reminders:', reminders.length);
    console.log('getUpcomingReminders - reminders:', reminders);

    return res.status(200).json({
      success: true,
      count: reminders.length,
      reminders
    });
  } catch (error) {
    console.error('Get upcoming reminders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching upcoming reminders',
      error: error.message
    });
  }
};

exports.updateReminder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const { cropName, reminderType, date, notes, completed } = req.body;

    let reminder = await Reminder.findOne({ _id: id, userId });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    if (cropName) reminder.cropName = cropName;
    if (reminderType) reminder.reminderType = reminderType;
    if (date) reminder.date = new Date(date);
    if (notes !== undefined) reminder.notes = notes;
    if (completed !== undefined) reminder.completed = completed;
    reminder.updatedAt = Date.now();

    await reminder.save();

    return res.status(200).json({
      success: true,
      message: 'Reminder updated successfully',
      reminder
    });
  } catch (error) {
    console.error('Update reminder error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error updating reminder',
      error: error.message
    });
  }
};

exports.deleteReminder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const reminder = await Reminder.findOne({ _id: id, userId });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    await Reminder.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: 'Reminder deleted successfully'
    });
  } catch (error) {
    console.error('Delete reminder error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error deleting reminder',
      error: error.message
    });
  }
};

exports.completeReminder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    let reminder = await Reminder.findOne({ _id: id, userId });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    reminder.completed = true;
    reminder.updatedAt = Date.now();

    await reminder.save();

    return res.status(200).json({
      success: true,
      message: 'Reminder marked as complete',
      reminder
    });
  } catch (error) {
    console.error('Complete reminder error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error completing reminder',
      error: error.message
    });
  }
};

exports.debugReminders = async (req, res) => {
  try {
    const userId = req.userId;
    const reminders = await Reminder.find({ userId }).sort({ date: 1 });

    return res.status(200).json({
      success: true,
      count: reminders.length,
      reminders
    });
  } catch (error) {
    console.error('Debug reminders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching debug reminders',
      error: error.message
    });
  }
};
