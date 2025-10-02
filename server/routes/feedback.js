const express = require('express');
const FeedbackController = require('../controllers/feedbackController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, FeedbackController.addFeedback);
router.get('/', authenticateToken, FeedbackController.getFeedback);

module.exports = router;