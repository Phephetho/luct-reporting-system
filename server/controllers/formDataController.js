const db = require('../config/db');

class FormDataController {
    // Get all data needed for the report form
    static async getFormData(req, res) {
        try {
            // Get faculties
            const [faculties] = await db.execute('SELECT * FROM faculties ORDER BY faculty_name');

            // Get classes with course information
            const [classes] = await db.execute(`
                SELECT c.*, co.course_name, co.course_code 
                FROM classes c 
                LEFT JOIN courses co ON c.course_id = co.id 
                ORDER BY c.class_name
            `);

            // Get venues
            const [venues] = await db.execute('SELECT * FROM venues ORDER BY venue_name');

            // Get courses
            const [courses] = await db.execute('SELECT * FROM courses ORDER BY course_name');

            res.json({
                faculties,
                classes: classes.map(cls => ({
                    ...cls,
                    display_name: `${cls.class_name} (${cls.course_code} - ${cls.total_students} students)`
                })),
                venues,
                courses
            });

        } catch (error) {
            console.error('Get form data error:', error);
            res.status(500).json({ message: 'Error fetching form data: ' + error.message });
        }
    }

    // Get class details for auto-filling
    static async getClassDetails(req, res) {
        try {
            const { classId } = req.params;

            const [classes] = await db.execute(`
                SELECT c.*, co.course_name, co.course_code, u.name as lecturer_name
                FROM classes c 
                LEFT JOIN courses co ON c.course_id = co.id
                LEFT JOIN users u ON c.lecturer_id = u.id
                WHERE c.id = ?
            `, [classId]);

            if (classes.length === 0) {
                return res.status(404).json({ message: 'Class not found' });
            }

            res.json({ class: classes[0] });

        } catch (error) {
            console.error('Get class details error:', error);
            res.status(500).json({ message: 'Error fetching class details: ' + error.message });
        }
    }
}

module.exports = FormDataController;