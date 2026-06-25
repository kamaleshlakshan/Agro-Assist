const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const adminController = require('../controllers/adminController');

router.get('/users', auth, adminAuth, adminController.getAllUsers);
router.get('/users/active', auth, adminAuth, adminController.getActiveUsers);
router.get('/stats', auth, adminAuth, adminController.getDashboardStats);
router.get('/user/:userId', auth, adminAuth, adminController.getUserDetails);
router.get('/user/:userId/activity', auth, adminAuth, adminController.getUserActivity);
router.put('/user/:userId/deactivate', auth, adminAuth, adminController.deactivateUser);
router.put('/user/:userId/activate', auth, adminAuth, adminController.activateUser);
router.put('/user/:userId/block', auth, adminAuth, adminController.blockUser);
router.put('/user/:userId/unblock', auth, adminAuth, adminController.unblockUser);
router.put('/user/:userId/delete', auth, adminAuth, adminController.deleteUser);

module.exports = router;
