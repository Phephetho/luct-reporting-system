const db = require('../config/db');

class ReportController {
    // Create new report
    static async createReport(req, res) {
        try {
            // All 14 required fields from assignment
            const {
                faculty_name,
                class_name,
                week_of_reporting,
                date_of_lecture,
                course_name,
                course_code,
                lecturer_name,
                actual_students_present,
                total_students,
                venue,
                scheduled_time,
                topic_taught,
                learning_outcomes,
                recommendations
            } = req.body;

            console.log('Received report data:', req.body);

            // Validate all required fields
            const requiredFields = {
                faculty_name, class_name, week_of_reporting, date_of_lecture,
                course_name, course_code, lecturer_name, actual_students_present,
                total_students, venue, scheduled_time, topic_taught, learning_outcomes
            };

            const missingFields = Object.entries(requiredFields)
                .filter(([key, value]) => !value)
                .map(([key]) => key);

            if (missingFields.length > 0) {
                return res.status(400).json({
                    message: 'Missing required fields',
                    missingFields
                });
            }

            // Insert into database
            const [result] = await db.execute(
                `INSERT INTO reports (
                    faculty_name, class_name, week_of_reporting, date_of_lecture,
                    course_name, course_code, lecturer_name, actual_students_present,
                    total_students, venue, scheduled_time, topic_taught,
                    learning_outcomes, recommendations, created_by
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    faculty_name, class_name, week_of_reporting, date_of_lecture,
                    course_name, course_code, lecturer_name, actual_students_present,
                    total_students, venue, scheduled_time, topic_taught,
                    learning_outcomes, recommendations || '', req.user.id
                ]
            );

            res.status(201).json({
                message: 'Lecture report submitted successfully with all required data',
                reportId: result.insertId,
                submittedFields: 14 // All fields from the assignment
            });

        } catch (error) {
            console.error('Create report error:', error);
            res.status(500).json({ message: 'Error creating report: ' + error.message });
        }
    }

    // Get all reports (with filters based on role)
    static async getReports(req, res) {
        try {
            const { page = 1, limit = 10, class_id, lecturer_id } = req.query;
            const offset = (page - 1) * limit;

            let query = `
                SELECT r.*, c.class_name, c.faculty, u.name as lecturer_name,
                    (SELECT COUNT(*) FROM ratings WHERE report_id = r.id) as rating_count,
                    (SELECT AVG(rating) FROM ratings WHERE report_id = r.id) as average_rating
                FROM reports r 
                JOIN classes c ON r.class_id = c.id 
                JOIN users u ON r.created_by = u.id 
            `;
            let params = [];

            // Role-based filtering
            if (req.user.role === 'lecturer') {
                query += ' WHERE r.created_by = ?';
                params.push(req.user.id);
            } else if (req.user.role === 'student') {
                // Students see all reports (could be filtered by their classes)
                query += ' WHERE 1=1';
            }

            if (class_id) {
                query += ' AND r.class_id = ?';
                params.push(class_id);
            }

            if (lecturer_id) {
                query += ' AND r.created_by = ?';
                params.push(lecturer_id);
            }

            query += ' ORDER BY r.created_at DESC LIMIT ? OFFSET ?';
            params.push(parseInt(limit), offset);

            const [reports] = await db.execute(query, params);

            // Get total count for pagination
            const countQuery = query.replace(/SELECT[\s\S]*?FROM/, 'SELECT COUNT(*) as total FROM')
                .replace(/ORDER BY[\s\S]*?LIMIT[\s\S]*?OFFSET[\s\S]*/, '');
            const [countResult] = await db.execute(countQuery, params.slice(0, -2));

            res.json({
                reports,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total: countResult[0].total,
                    pages: Math.ceil(countResult[0].total / limit)
                }
            });

        } catch (error) {
            console.error('Get reports error:', error);
            res.status(500).json({ message: 'Error fetching reports: ' + error.message });
        }
    }

    // Get single report by ID
    static async getReportById(req, res) {
        try {
            const [reports] = await db.execute(`
                SELECT r.*, c.class_name, c.faculty, u.name as lecturer_name,
                    (SELECT COUNT(*) FROM ratings WHERE report_id = r.id) as rating_count,
                    (SELECT AVG(rating) FROM ratings WHERE report_id = r.id) as average_rating
                FROM reports r 
                JOIN classes c ON r.class_id = c.id 
                JOIN users u ON r.created_by = u.id 
                WHERE r.id = ?
            `, [req.params.id]);

            if (reports.length === 0) {
                return res.status(404).json({ message: 'Report not found' });
            }

            res.json({
                report: reports[0]
            });

        } catch (error) {
            console.error('Get report error:', error);
            res.status(500).json({ message: 'Error fetching report: ' + error.message });
        }
    }

    // Update report
    static async updateReport(req, res) {
        try {
            const { id } = req.params;
            const updateFields = req.body;

            // Check if report exists and user has permission
            const [reports] = await db.execute(
                'SELECT * FROM reports WHERE id = ? AND created_by = ?',
                [id, req.user.id]
            );

            if (reports.length === 0) {
                return res.status(404).json({ message: 'Report not found or access denied' });
            }

            const allowedFields = [
                'week_of_reporting', 'date_of_lecture', 'actual_students_present',
                'scheduled_time', 'topic_taught', 'learning_outcomes', 'recommendations'
            ];

            const setClause = [];
            const values = [];

            allowedFields.forEach(field => {
                if (updateFields[field] !== undefined) {
                    setClause.push(`${field} = ?`);
                    values.push(updateFields[field]);
                }
            });

            if (setClause.length === 0) {
                return res.status(400).json({ message: 'No valid fields to update' });
            }

            values.push(id);
            await db.execute(
                `UPDATE reports SET ${setClause.join(', ')} WHERE id = ?`,
                values
            );

            res.json({ message: 'Report updated successfully' });

        } catch (error) {
            console.error('Update report error:', error);
            res.status(500).json({ message: 'Error updating report: ' + error.message });
        }
    }
}

module.exports = ReportController;