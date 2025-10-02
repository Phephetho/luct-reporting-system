const db = require('../config/db');

class FeedbackController {
    // Add feedback to report
    static async addFeedback(req, res) {
        try {
            const { report_id, feedback_text, status = 'reviewed' } = req.body;

            // Check if user is principal lecturer
            if (req.user.role !== 'principal_lecturer') {
                return res.status(403).json({ message: 'Only principal lecturers can add feedback' });
            }

            // Check if report exists
            const [reports] = await db.execute(
                'SELECT * FROM reports WHERE id = ?',
                [report_id]
            );

            if (reports.length === 0) {
                return res.status(404).json({ message: 'Report not found' });
            }

            // Check if feedback already exists
            const [existingFeedback] = await db.execute(
                'SELECT * FROM feedback WHERE report_id = ? AND principal_lecturer_id = ?',
                [report_id, req.user.id]
            );

            if (existingFeedback.length > 0) {
                // Update existing feedback
                await db.execute(
                    'UPDATE feedback SET feedback_text = ?, status = ?, updated_at = NOW() WHERE id = ?',
                    [feedback_text, status, existingFeedback[0].id]
                );
            } else {
                // Add new feedback
                await db.execute(
                    'INSERT INTO feedback (report_id, principal_lecturer_id, feedback_text, status) VALUES (?, ?, ?, ?)',
                    [report_id, req.user.id, feedback_text, status]
                );
            }

            res.json({ message: 'Feedback submitted successfully' });

        } catch (error) {
            console.error('Add feedback error:', error);
            res.status(500).json({ message: 'Error adding feedback: ' + error.message });
        }
    }

    // Get feedback for reports
    static async getFeedback(req, res) {
        try {
            const { report_id, status } = req.query;

            let query = `
                SELECT f.*, u.name as principal_name, r.topic_taught, c.class_name
                FROM feedback f 
                JOIN users u ON f.principal_lecturer_id = u.id
                JOIN reports r ON f.report_id = r.id
                JOIN classes c ON r.class_id = c.id
                WHERE 1=1
            `;
            let params = [];

            if (report_id) {
                query += ' AND f.report_id = ?';
                params.push(report_id);
            }

            if (status) {
                query += ' AND f.status = ?';
                params.push(status);
            }

            // Principal lecturers see only their feedback, program leaders see all
            if (req.user.role === 'principal_lecturer') {
                query += ' AND f.principal_lecturer_id = ?';
                params.push(req.user.id);
            }

            query += ' ORDER BY f.updated_at DESC';

            const [feedback] = await db.execute(query, params);
            res.json({ feedback });

        } catch (error) {
            console.error('Get feedback error:', error);
            res.status(500).json({ message: 'Error fetching feedback: ' + error.message });
        }
    }
}

module.exports = FeedbackController;