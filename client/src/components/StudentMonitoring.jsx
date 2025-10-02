import React, { useState, useEffect } from 'react';

const StudentMonitoring = ({ user }) => {
    const [progress, setProgress] = useState({});
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        // Mock data for student monitoring
        setProgress({
            attendance: '85%',
            assignments: '12/15',
            averageGrade: 'B+',
            completedCourses: 8
        });

        setCourses([
            { name: 'Web Applications', progress: 75, lecturer: 'Mr Thokoana' },
            { name: 'Programming Fundamentals', progress: 90, lecturer: 'Mr Bila' },
            { name: 'Database Systems', progress: 60, lecturer: 'Mr Molaoa Lecturer' },
            { name: 'Business Systems', progress: 85, lecturer: 'Mrs Mathe Instructor' }
        ]);
    }, []);

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-success text-white">
                            <h4 className="mb-0">
                                <i className="fas fa-chart-line me-2"></i>
                                Student Monitoring Dashboard
                            </h4>
                        </div>
                        <div className="card-body">
                            {/* Progress Stats */}
                            <div className="row mb-4">
                                <div className="col-md-3">
                                    <div className="card text-white bg-primary">
                                        <div className="card-body text-center">
                                            <h5>Attendance</h5>
                                            <h3>{progress.attendance}</h3>
                                            <small>Overall Rate</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-info">
                                        <div className="card-body text-center">
                                            <h5>Assignments</h5>
                                            <h3>{progress.assignments}</h3>
                                            <small>Completed</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-warning">
                                        <div className="card-body text-center">
                                            <h5>Average Grade</h5>
                                            <h3>{progress.averageGrade}</h3>
                                            <small>Current</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-success">
                                        <div className="card-body text-center">
                                            <h5>Courses</h5>
                                            <h3>{progress.completedCourses}</h3>
                                            <small>Completed</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Course Progress */}
                            <h5>Course Progress</h5>
                            <div className="row">
                                {courses.map((course, index) => (
                                    <div key={index} className="col-md-6 mb-3">
                                        <div className="card">
                                            <div className="card-body">
                                                <h6>{course.name}</h6>
                                                <p className="mb-1">Lecturer: {course.lecturer}</p>
                                                <div className="progress mb-2">
                                                    <div
                                                        className="progress-bar"
                                                        style={{ width: `${course.progress}%` }}
                                                    >
                                                        {course.progress}%
                                                    </div>
                                                </div>
                                                <small className="text-muted">Course Completion</small>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Activities */}
                            <div className="mt-4">
                                <h5>Recent Activities</h5>
                                <div className="list-group">
                                    <div className="list-group-item">
                                        <i className="fas fa-check-circle text-success me-2"></i>
                                        Completed assignment: Web App Project
                                    </div>
                                    <div className="list-group-item">
                                        <i className="fas fa-book text-primary me-2"></i>
                                        Attended lecture: React Components
                                    </div>
                                    <div className="list-group-item">
                                        <i className="fas fa-star text-warning me-2"></i>
                                        Rated lecture: Database Design
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentMonitoring;