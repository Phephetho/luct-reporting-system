import React, { useState, useEffect } from 'react';

const StudentRating = ({ user }) => {
    const [lectures, setLectures] = useState([]);

    useEffect(() => {
        // Mock data for rateable lectures
        setLectures([
            {
                id: 1,
                course: 'Web Applications',
                lecturer: 'Mr Thokoana Lecturer',
                topic: 'React Components and Props',
                date: '2024-09-20',
                hasRated: false
            },
            {
                id: 2,
                course: 'Database Systems',
                lecturer: 'Mr Molaoa Lecturer',
                topic: 'SQL Query Optimization',
                date: '2024-09-18',
                hasRated: true,
                rating: 4,
                comment: 'Great explanation of complex topics'
            },
            {
                id: 3,
                course: 'Programming Fundamentals',
                lecturer: 'Mr Makhaola',
                topic: 'Python Functions',
                date: '2024-09-15',
                hasRated: false
            }
        ]);
    }, []);

    const handleRateLecture = (lectureId, rating, comment = '') => {
        setLectures(prev =>
            prev.map(lecture =>
                lecture.id === lectureId
                    ? { ...lecture, hasRated: true, rating, comment }
                    : lecture
            )
        );
        alert(`Thank you for rating this lecture with ${rating} stars!`);
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-info text-white">
                            <h4 className="mb-0">
                                <i className="fas fa-star me-2"></i>
                                Rate Your Lectures
                            </h4>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                {lectures.map(lecture => (
                                    <div key={lecture.id} className="col-md-6 mb-4">
                                        <div className="card h-100">
                                            <div className="card-header">
                                                <h6 className="mb-0">{lecture.topic}</h6>
                                            </div>
                                            <div className="card-body">
                                                <p className="mb-2">
                                                    <strong>Course:</strong> {lecture.course}
                                                </p>
                                                <p className="mb-2">
                                                    <strong>Lecturer:</strong> {lecture.lecturer}
                                                </p>
                                                <p className="mb-3">
                                                    <strong>Date:</strong> {new Date(lecture.date).toLocaleDateString()}
                                                </p>

                                                {lecture.hasRated ? (
                                                    <div className="rated-section">
                                                        <div className="alert alert-success">
                                                            <i className="fas fa-check me-2"></i>
                                                            You rated:
                                                            <span className="ms-2">
                                                                {Array.from({ length: 5 }, (_, i) => (
                                                                    <i
                                                                        key={i}
                                                                        className={`fas fa-star ${i < lecture.rating ? 'text-warning' : 'text-muted'}`}
                                                                    ></i>
                                                                ))}
                                                            </span>
                                                        </div>
                                                        {lecture.comment && (
                                                            <p className="mt-2">
                                                                <strong>Your comment:</strong> {lecture.comment}
                                                            </p>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="rating-section">
                                                        <p className="mb-2"><strong>Rate this lecture:</strong></p>
                                                        <div className="star-rating mb-3">
                                                            {[1, 2, 3, 4, 5].map(star => (
                                                                <button
                                                                    key={star}
                                                                    className="btn btn-outline-warning btn-sm me-1"
                                                                    onClick={() => handleRateLecture(lecture.id, star)}
                                                                >
                                                                    <i className="fas fa-star"></i> {star}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentRating;