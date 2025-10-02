const db = require('../config/db');

class RatingController {
    // Add rating to report
    static async addRating(req, res) {
        try {
            const { report_id, rating, comment } = req.body;

            // Check if report exists
            const [reports] = await db.execute(
                'SELECT * FROM reports WHERE id = ?',
                [report_id]
            );

            if (reports.length === 0) {
                return res.status(404).json({ message: 'Report not found' });
            }

            // Check if user already rated this report
            const [existingRatings] = await db.execute(
                'SELECT * FROM ratings WHERE report_id = ? AND rated_by = ?',
                [report_id, req.user.id]
            );

            if (existingRatings.length > 0) {
                return res.status(400).json({ message: 'You have already rated this report' });
            }

            // Add rating
            await db.execute(
                'INSERT INTO ratings (report_id, rated_by, rating, comment) VALUES (?, ?, ?, ?)',
                [report_id, req.user.id, rating, comment]
            );

            // Update average rating in reports table
            const [avgResult] = await db.execute(
                'SELECT AVG(rating) as average_rating FROM ratings WHERE report_id = ?',
                [report_id]
            );

            res.status(201).json({
                message: 'Rating added successfully',
                average_rating: parseFloat(avgResult[0].average_rating || 0).toFixed(1)
            });

        } catch (error) {
            console.error('Add rating error:', error);
            res.status(500).json({ message: 'Error adding rating: ' + error.message });
        }
    }

    // Get ratings for a report
    static async getRatings(req, res) {
        try {
            const [ratings] = await db.execute(`
                SELECT r.*, u.name as rater_name 
                FROM ratings r 
                JOIN users u ON r.rated_by = u.id 
                WHERE r.report_id = ?
                ORDER BY r.created_at DESC
            `, [req.params.reportId]);

            res.json({ ratings });

        } catch (error) {
            console.error('Get ratings error:', error);
            res.status(500).json({ message: 'Error fetching ratings: ' + error.message });
        }
    }

    // Get user's ratings
    static async getUserRatings(req, res) {
        try {
            const [ratings] = await db.execute(`
                SELECT r.*, rep.topic_taught, rep.date_of_lecture, 
                       c.class_name, u.name as lecturer_name
                FROM ratings r 
                JOIN reports rep ON r.report_id = rep.id
                JOIN classes c ON rep.class_id = c.id
                JOIN users u ON rep.created_by = u.id
                WHERE r.rated_by = ?
                ORDER BY r.created_at DESC
            `, [req.user.id]);

            res.json({ ratings });

        } catch (error) {
            console.error('Get user ratings error:', error);
            res.status(500).json({ message: 'Error fetching user ratings: ' + error.message });
        }
    }
}

module.exports = RatingController;