const express = require('express');
const CourseController = require('../controllers/courseController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', CourseController.getCourses);
router.post('/', authenticateToken, CourseController.createCourse);
router.get('/classes', CourseController.getClasses);
router.post('/assign-lecturer', authenticateToken, CourseController.assignLecturer);
router.get('/faculties-venues', CourseController.getFaculties);

module.exports = router;