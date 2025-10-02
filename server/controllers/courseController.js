const db = require('../config/db');

class CourseController {
    // Get all courses
    static async getCourses(req, res) {
        try {
            const [courses] = await db.execute(`
                SELECT c.*, u.name as program_leader_name 
                FROM courses c 
                LEFT JOIN users u ON c.program_leader_id = u.id 
                ORDER BY c.course_code
            `);

            res.json({ courses });

        } catch (error) {
            console.error('Get courses error:', error);
            res.status(500).json({ message: 'Error fetching courses: ' + error.message });
        }
    }

    // Create new course (Program Leader only)
    static async createCourse(req, res) {
        try {
            if (req.user.role !== 'program_leader') {
                return res.status(403).json({ message: 'Only program leaders can create courses' });
            }

            const { course_code, course_name, semester, credits, stream, description } = req.body;

            const [result] = await db.execute(
                'INSERT INTO courses (course_code, course_name, semester, credits, stream, description, program_leader_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [course_code, course_name, semester, credits, stream, description, req.user.id]
            );

            res.status(201).json({
                message: 'Course created successfully',
                courseId: result.insertId
            });

        } catch (error) {
            console.error('Create course error:', error);
            res.status(500).json({ message: 'Error creating course: ' + error.message });
        }
    }

    // Get all classes
    static async getClasses(req, res) {
        try {
            const [classes] = await db.execute(`
                SELECT c.*, co.course_code, co.course_name, u.name as lecturer_name 
                FROM classes c 
                LEFT JOIN courses co ON c.course_id = co.id
                LEFT JOIN users u ON c.lecturer_id = u.id
                ORDER BY c.class_name
            `);

            res.json({ classes });

        } catch (error) {
            console.error('Get classes error:', error);
            res.status(500).json({ message: 'Error fetching classes: ' + error.message });
        }
    }

    // Assign lecturer to class
    static async assignLecturer(req, res) {
        try {
            const { class_id, lecturer_id } = req.body;

            await db.execute(
                'UPDATE classes SET lecturer_id = ? WHERE id = ?',
                [lecturer_id, class_id]
            );

            res.json({ message: 'Lecturer assigned successfully' });

        } catch (error) {
            console.error('Assign lecturer error:', error);
            res.status(500).json({ message: 'Error assigning lecturer: ' + error.message });
        }
    }

    // Get faculties and venues
    static async getFaculties(req, res) {
        try {
            const [faculties] = await db.execute('SELECT * FROM faculties ORDER BY faculty_name');
            const [venues] = await db.execute('SELECT * FROM venues ORDER BY venue_name');

            res.json({ faculties, venues });

        } catch (error) {
            console.error('Get faculties error:', error);
            res.status(500).json({ message: 'Error fetching data: ' + error.message });
        }
    }
}

module.exports = CourseController;