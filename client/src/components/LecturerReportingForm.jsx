import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LecturerReportingForm = ({ user }) => {
    const navigate = useNavigate();

    // All 14 required fields from assignment
    const [formData, setFormData] = useState({
        faculty_name: 'Faculty of Information Communication Technology',
        class_name: '',
        week_of_reporting: '',
        date_of_lecture: '',
        course_name: '',
        course_code: '',
        lecturer_name: user?.name || '',
        actual_students_present: '',
        total_students: '',
        venue: '',
        scheduled_time: '',
        topic_taught: '',
        learning_outcomes: '',
        recommendations: ''
    });

    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(false);

    // Sample data - in real app, this would come from API
    const sampleClasses = [
        {
            id: 1,
            class_name: 'BIT Year 2 - Web Applications',
            course_name: 'Web Application Development',
            course_code: 'DIT201',
            total_students: 45,
            faculty: 'Faculty of Information Communication Technology'
        },
        {
            id: 2,
            class_name: 'DIT Year 1 - Programming Fundamentals',
            course_name: 'Programming Fundamentals',
            course_code: 'DIT101',
            total_students: 60,
            faculty: 'Faculty of Information Communication Technology'
        },
        {
            id: 3,
            class_name: 'BBIT Year 3 - Database Systems',
            course_name: 'Advanced Database Management',
            course_code: 'BBIT301',
            total_students: 35,
            faculty: 'Faculty of Information Communication Technology'
        }
    ];

    const venues = [
        'ICT Lab 1', 'Room 10', 'Room 12', 'Lecture Hall 2', 'Computer Lab 3'
    ];

    useEffect(() => {
        setClasses(sampleClasses);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        const updatedData = {
            ...formData,
            [name]: value
        };

        setFormData(updatedData);

        // Auto-fill when class is selected
        if (name === 'class_name' && value) {
            const selectedClass = classes.find(cls => cls.class_name === value);
            if (selectedClass) {
                setFormData(prev => ({
                    ...prev,
                    course_name: selectedClass.course_name,
                    course_code: selectedClass.course_code,
                    total_students: selectedClass.total_students.toString(),
                    faculty_name: selectedClass.faculty
                }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Validate required fields
            const requiredFields = [
                'faculty_name', 'class_name', 'week_of_reporting', 'date_of_lecture',
                'course_name', 'course_code', 'lecturer_name', 'actual_students_present',
                'total_students', 'venue', 'scheduled_time', 'topic_taught', 'learning_outcomes'
            ];

            const missingFields = requiredFields.filter(field => !formData[field]);

            if (missingFields.length > 0) {
                alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
                setLoading(false);
                return;
            }

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            console.log('Report submitted:', formData);
            alert('✅ Report submitted successfully!');

            // Reset form
            setFormData({
                faculty_name: 'Faculty of Information Communication Technology',
                class_name: '',
                week_of_reporting: '',
                date_of_lecture: '',
                course_name: '',
                course_code: '',
                lecturer_name: user?.name || '',
                actual_students_present: '',
                total_students: '',
                venue: '',
                scheduled_time: '',
                topic_taught: '',
                learning_outcomes: '',
                recommendations: ''
            });

        } catch (error) {
            console.error('Error submitting report:', error);
            alert('❌ Error submitting report. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-1">
                                <i className="fas fa-file-alt me-2"></i>
                                Lecturer Reporting Form
                            </h4>
                            <small>Complete all 14 required fields</small>
                        </div>

                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                {/* Row 1: Faculty and Class */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Faculty Name *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="faculty_name"
                                            value={formData.faculty_name}
                                            onChange={handleInputChange}
                                            required
                                            readOnly
                                            style={{ backgroundColor: '#f8f9fa' }}
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Class Name *</label>
                                        <select
                                            className="form-select"
                                            name="class_name"
                                            value={formData.class_name}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">Select Class</option>
                                            {classes.map(cls => (
                                                <option key={cls.id} value={cls.class_name}>
                                                    {cls.class_name} ({cls.total_students} students)
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Row 2: Week, Date, Time */}
                                <div className="row mb-3">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Week of Reporting *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="week_of_reporting"
                                            value={formData.week_of_reporting}
                                            onChange={handleInputChange}
                                            placeholder="e.g., Week 5"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Date of Lecture *</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="date_of_lecture"
                                            value={formData.date_of_lecture}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Scheduled Time *</label>
                                        <input
                                            type="time"
                                            className="form-control"
                                            name="scheduled_time"
                                            value={formData.scheduled_time}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Row 3: Course Information */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Course Name *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="course_name"
                                            value={formData.course_name}
                                            onChange={handleInputChange}
                                            required
                                            readOnly
                                            style={{ backgroundColor: '#f8f9fa' }}
                                        />
                                        <small className="text-muted">Auto-filled from class selection</small>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Course Code *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="course_code"
                                            value={formData.course_code}
                                            onChange={handleInputChange}
                                            required
                                            readOnly
                                            style={{ backgroundColor: '#f8f9fa' }}
                                        />
                                        <small className="text-muted">Auto-filled from class selection</small>
                                    </div>
                                </div>

                                {/* Row 4: Lecturer and Students */}
                                <div className="row mb-3">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Lecturer's Name *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="lecturer_name"
                                            value={formData.lecturer_name}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Total Students *</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="total_students"
                                            value={formData.total_students}
                                            onChange={handleInputChange}
                                            required
                                            readOnly
                                            style={{ backgroundColor: '#f8f9fa' }}
                                        />
                                        <small className="text-muted">Auto-filled from class data</small>
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Actual Present *</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="actual_students_present"
                                            value={formData.actual_students_present}
                                            onChange={handleInputChange}
                                            min="0"
                                            max={formData.total_students || 100}
                                            required
                                        />
                                        {formData.total_students && (
                                            <small className="text-muted">
                                                Max: {formData.total_students} students
                                            </small>
                                        )}
                                    </div>
                                </div>

                                {/* Row 5: Venue */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Venue *</label>
                                        <select
                                            className="form-select"
                                            name="venue"
                                            value={formData.venue}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">Select Venue</option>
                                            {venues.map((venue, index) => (
                                                <option key={index} value={venue}>
                                                    {venue}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Row 6: Topic Taught */}
                                <div className="row mb-3">
                                    <div className="col-12">
                                        <label className="form-label fw-bold">Topic Taught *</label>
                                        <textarea
                                            className="form-control"
                                            name="topic_taught"
                                            value={formData.topic_taught}
                                            onChange={handleInputChange}
                                            rows="3"
                                            placeholder="Describe the topic covered in detail..."
                                            required
                                        ></textarea>
                                    </div>
                                </div>

                                {/* Row 7: Learning Outcomes */}
                                <div className="row mb-3">
                                    <div className="col-12">
                                        <label className="form-label fw-bold">Learning Outcomes *</label>
                                        <textarea
                                            className="form-control"
                                            name="learning_outcomes"
                                            value={formData.learning_outcomes}
                                            onChange={handleInputChange}
                                            rows="3"
                                            placeholder="What should students learn from this topic?..."
                                            required
                                        ></textarea>
                                    </div>
                                </div>

                                {/* Row 8: Recommendations */}
                                <div className="row mb-4">
                                    <div className="col-12">
                                        <label className="form-label fw-bold">Recommendations</label>
                                        <textarea
                                            className="form-control"
                                            name="recommendations"
                                            value={formData.recommendations}
                                            onChange={handleInputChange}
                                            rows="3"
                                            placeholder="Any recommendations for improvement..."
                                        ></textarea>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="d-grid gap-2 d-md-flex justify-content-md-end border-top pt-3">
                                    <button
                                        type="button"
                                        className="btn btn-secondary me-md-2"
                                        onClick={() => navigate('/dashboard')}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-success px-4"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Submitting...
                                            </>
                                        ) : (
                                            'Submit Report'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LecturerReportingForm;