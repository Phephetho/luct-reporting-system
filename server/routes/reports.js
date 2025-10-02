const express = require('express');
const ReportController = require('../controllers/reportController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, ReportController.createReport);
router.get('/', authenticateToken, ReportController.getReports);
router.get('/:id', authenticateToken, ReportController.getReportById);
router.put('/:id', authenticateToken, ReportController.updateReport);

module.exports = router;