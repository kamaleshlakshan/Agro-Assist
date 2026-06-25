const User = require('../models/User');
const Crop = require('../models/Crop');
const Reminder = require('../models/Reminder');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalUsers: users.length,
      users
    });
  } catch (error) {
    console.error('Get users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getActiveUsers = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const activeUsers = await User.find({
      isActive: true,
      lastLogin: { $gte: thirtyDaysAgo }
    }).select('-password')
      .sort({ lastLogin: -1 });

    // If no user has a recent login, show users that are actively enabled
    const activeUsersFallback = activeUsers.length === 0
      ? await User.find({ isActive: true }).select('-password').sort({ createdAt: -1 })
      : activeUsers;

    return res.status(200).json({
      success: true,
      activeUsers: activeUsersFallback.length,
      users: activeUsersFallback
    });
  } catch (error) {
    console.error('Get active users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const adminUsers = await User.countDocuments({ role: 'admin' });
    const regularUsers = await User.countDocuments({ role: 'user' });

    const totalCrops = await Crop.countDocuments({});
    const healthyCrops = await Crop.countDocuments({ diseaseStatus: 'healthy' });
    const diseasedCrops = await Crop.countDocuments({ diseaseStatus: 'diseased' });

    const totalReminders = await Reminder.countDocuments({});

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const activeUsers = await User.countDocuments({
      isActive: true,
      lastLogin: { $gte: thirtyDaysAgo }
    });

    const activeUsersFallback = activeUsers === 0
      ? await User.countDocuments({ isActive: true })
      : activeUsers;

    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });

    return res.status(200).json({
      success: true,
      stats: {
        users: {
          total: totalUsers,
          admins: adminUsers,
          regularUsers,
          activeInLastMonth: activeUsersFallback,
          newThisMonth: newUsersThisMonth
        },
        crops: {
          total: totalCrops,
          healthy: healthyCrops,
          diseased: diseasedCrops
        },
        reminders: {
          total: totalReminders
        }
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const userCrops = await Crop.find({ userId });
    const userReminders = await Reminder.find({ userId });

    return res.status(200).json({
      success: true,
      user: {
        ...user.toObject(),
        cropsCount: userCrops.length,
        remindersCount: userReminders.length,
        crops: userCrops.length > 0 ? userCrops.slice(0, 5) : [],
        reminders: userReminders.length > 0 ? userReminders.slice(0, 5) : []
      }
    });
  } catch (error) {
    console.error('Get user details error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getUserActivity = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).select('activityLog');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      activityLog: user.activityLog || []
    });
  } catch (error) {
    console.error('Get user activity error:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.blockUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByIdAndUpdate(
      userId,
      {
        isActive: false,
        $push: {
          activityLog: {
            type: 'status_change',
            message: 'User blocked by admin',
            timestamp: new Date()
          }
        }
      },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({ success: true, message: 'User blocked successfully', user });
  } catch (error) {
    console.error('Block user error:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.unblockUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByIdAndUpdate(
      userId,
      {
        isActive: true,
        $push: {
          activityLog: {
            type: 'status_change',
            message: 'User unblocked by admin',
            timestamp: new Date()
          }
        }
      },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({ success: true, message: 'User unblocked successfully', user });
  } catch (error) {
    console.error('Unblock user error:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.deactivateUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive: false },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User deactivated successfully',
      user
    });
  } catch (error) {
    console.error('Deactivate user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.activateUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive: true },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User activated successfully',
      user
    });
  } catch (error) {
    console.error('Activate user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin users cannot be deleted'
      });
    }

    await User.findByIdAndDelete(userId);

    return res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};
