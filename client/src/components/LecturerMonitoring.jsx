import React, { useState, useEffect } from 'react';

const LecturerMonitoring = ({ user }) => {
    const [stats, setStats] = useState({});
    const [recentReports, setRecentReports] = useState([]);

    useEffect(() => {
        // Mock data for lecturer monitoring
        setStats({
            totalReports: 15,
            averageAttendance: '78%',
            pendingFeedback: 3,
            studentSatisfaction: '4.2/5'
        });

        setRecentReports([
            { id: 1, class: 'BIT Year 2', topic: 'React State', date: '2024-09-25', attendance: '38/45' },
            { id: 2, class: 'DIT Year 1', topic: 'Python Loops', date: '2024-09-24', attendance: '52/60' },
            { id: 3, class: 'BBIT Year 3', topic: 'SQL Joins', date: '2024-09-23', attendance: '30/35' }
        ]);
    }, []);

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-warning text-dark">
                            <h4 className="mb-0">
                                <i className="fas fa-chart-bar me-2"></i>
                                Lecturer Monitoring Dashboard
                            </h4>
                        </div>
                        <div className="card-body">
                            {/* Statistics */}
                            <div className="row mb-4">
                                <div className="col-md-3">
                                    <div className="card text-white bg-primary">
                                        <div className="card-body text-center">
                                            <h5>Total Reports</h5>
                                            <h3>{stats.totalReports}</h3>
                                            <small>This Semester</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-success">
                                        <div className="card-body text-center">
                                            <h5>Avg Attendance</h5>
                                            <h3>{stats.averageAttendance}</h3>
                                            <small>Overall</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-info">
                                        <div className="card-body text-center">
                                            <h5>Pending Feedback</h5>
                                            <h3>{stats.pendingFeedback}</h3>
                                            <small>Awaiting Review</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-secondary">
                                        <div className="card-body text-center">
                                            <h5>Satisfaction</h5>
                                            <h3>{stats.studentSatisfaction}</h3>
                                            <small>Student Rating</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Reports */}
                            <h5>Recent Lecture Reports</h5>
                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Class</th>
                                            <th>Topic</th>
                                            <th>Date</th>
                                            <th>Attendance</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentReports.map(report => (
                                            <tr key={report.id}>
                                                <td>{report.class}</td>
                                                <td>{report.topic}</td>
                                                <td>{new Date(report.date).toLocaleDateString()}</td>
                                                <td>{report.attendance}</td>
                                                <td>
                                                    <button className="btn btn-primary btn-sm me-1">
                                                        View
                                                    </button>
                                                    <button className="btn btn-success btn-sm">
                                                        Edit
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LecturerMonitoring;