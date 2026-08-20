const express = require('express');
const { uploadMiddleware, createAnalyzeController } = require('../controllers/analyzeController');

const router = express.Router();
const analyzeController = createAnalyzeController();

router.post('/', uploadMiddleware, analyzeController);

module.exports = router;
