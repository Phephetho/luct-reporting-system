const express = require('express');
const FormDataController = require('../controllers/formDataController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, FormDataController.getFormData);
router.get('/class/:classId', authenticateToken, FormDataController.getClassDetails);

module.exports = router;