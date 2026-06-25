const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/multer');

router.use(authMiddleware);

router.post('/analyze', upload.single('image'), aiController.analyzeImage);

router.get('/history', aiController.getAnalysisHistory);

module.exports = router;
