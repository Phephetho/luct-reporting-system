require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import routes
const formDataRoutes = require('./routes/formData');
const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
const ratingRoutes = require('./routes/ratings');
const feedbackRoutes = require('./routes/feedback');
const courseRoutes = require('./routes/courses');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/form-data', formDataRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/courses', courseRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'LUCT Reporting System API is running',
        timestamp: new Date().toISOString()
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('🚀 Server started successfully!');
    console.log('📍 Port:', PORT);
    console.log('🌐 URL: http://localhost:' + PORT);
    console.log('📊 API Health: http://localhost:' + PORT + '/api/health');
});