import React, { useState, useEffect } from 'react';

const PrincipalFeedback = ({ user }) => {
    const [reports, setReports] = useState([]);
    const [selectedReport, setSelectedReport] = useState(null);
    const [feedbackText, setFeedbackText] = useState('');

    useEffect(() => {
        // Mock data for reports needing feedback
        setReports([
            {
                id: 1,
                lecturer: 'Mr Thokoana Lecturer',
                course: 'Web Applications',
                class: 'BIT Year 2',
                topic: 'React Components',
                date: '2024-09-25',
                attendance: '38/45',
                status: 'pending',
                feedback: ''
            },
            {
                id: 2,
                lecturer: 'Mrs Mathe',
                course: 'Business Systems',
                class: 'DBIT Year 1',
                topic: 'ERP Systems',
                date: '2024-09-24',
                attendance: '48/55',
                status: 'reviewed',
                feedback: 'Good coverage of ERP concepts'
            },
            {
                id: 3,
                lecturer: 'Mr Liteboho Instructor',
                course: 'Database Systems',
                class: 'BBIT Year 3',
                topic: 'NoSQL Databases',
                date: '2024-09-23',
                attendance: '30/35',
                status: 'pending',
                feedback: ''
            }
        ]);
    }, []);

    const handleAddFeedback = (reportId) => {
        if (!feedbackText.trim()) {
            alert('Please enter feedback before submitting.');
            return;
        }

        setReports(prev =>
            prev.map(report =>
                report.id === reportId
                    ? { ...report, status: 'reviewed', feedback: feedbackText }
                    : report
            )
        );

        setSelectedReport(null);
        setFeedbackText('');
        alert('Feedback submitted successfully!');
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-warning text-dark">
                            <h4 className="mb-0">
                                <i className="fas fa-comments me-2"></i>
                                Lecture Reports Feedback
                            </h4>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Lecturer</th>
                                            <th>Course</th>
                                            <th>Class</th>
                                            <th>Topic</th>
                                            <th>Date</th>
                                            <th>Attendance</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reports.map(report => (
                                            <tr key={report.id}>
                                                <td>{report.lecturer}</td>
                                                <td>{report.course}</td>
                                                <td>{report.class}</td>
                                                <td>{report.topic}</td>
                                                <td>{new Date(report.date).toLocaleDateString()}</td>
                                                <td>{report.attendance}</td>
                                                <td>
                                                    <span className={`badge ${report.status === 'pending' ? 'bg-danger' : 'bg-success'}`}>
                                                        {report.status.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button
                                                        className="btn btn-primary btn-sm"
                                                        onClick={() => {
                                                            setSelectedReport(report);
                                                            setFeedbackText(report.feedback || '');
                                                        }}
                                                    >
                                                        {report.status === 'pending' ? 'Add Feedback' : 'View Feedback'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Feedback Modal */}
                            {selectedReport && (
                                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                                    <div className="modal-dialog">
                                        <div className="modal-content">
                                            <div className="modal-header">
                                                <h5 className="modal-title">
                                                    Feedback for {selectedReport.lecturer}
                                                </h5>
                                                <button
                                                    type="button"
                                                    className="btn-close"
                                                    onClick={() => {
                                                        setSelectedReport(null);
                                                        setFeedbackText('');
                                                    }}
                                                ></button>
                                            </div>
                                            <div className="modal-body">
                                                <p><strong>Topic:</strong> {selectedReport.topic}</p>
                                                <p><strong>Class:</strong> {selectedReport.class}</p>
                                                <p><strong>Date:</strong> {new Date(selectedReport.date).toLocaleDateString()}</p>

                                                <div className="mb-3">
                                                    <label className="form-label">Your Feedback:</label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="4"
                                                        value={feedbackText}
                                                        onChange={(e) => setFeedbackText(e.target.value)}
                                                        placeholder="Enter your feedback here..."
                                                    ></textarea>
                                                </div>
                                            </div>
                                            <div className="modal-footer">
                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                    onClick={() => {
                                                        setSelectedReport(null);
                                                        setFeedbackText('');
                                                    }}
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={() => handleAddFeedback(selectedReport.id)}
                                                >
                                                    Submit Feedback
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrincipalFeedback;