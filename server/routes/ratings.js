const express = require('express');
const RatingController = require('../controllers/ratingController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, RatingController.addRating);
router.get('/report/:reportId', authenticateToken, RatingController.getRatings);
router.get('/user/my-ratings', authenticateToken, RatingController.getUserRatings);

module.exports = router;