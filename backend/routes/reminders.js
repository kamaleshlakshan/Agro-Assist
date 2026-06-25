const express = require('express');
const router = express.Router();
const reminderController = require('../controllers/reminderController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.post('/', reminderController.createReminder);
router.get('/upcoming', reminderController.getUpcomingReminders);
router.get('/', reminderController.getAllReminders);
router.get('/debug', reminderController.debugReminders);
router.put('/:id', reminderController.updateReminder);
router.delete('/:id', reminderController.deleteReminder);
router.patch('/:id/complete', reminderController.completeReminder);

module.exports = router;
