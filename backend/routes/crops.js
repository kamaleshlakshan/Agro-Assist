const express = require('express');
const router = express.Router();
const cropController = require('../controllers/cropController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.post('/', cropController.createCrop);
router.get('/summary', cropController.getCropSummary);
router.get('/', cropController.getAllCrops);
router.get('/:id', cropController.getCropById);
router.put('/:id', cropController.updateCrop);
router.delete('/:id', cropController.deleteCrop);

module.exports = router;
