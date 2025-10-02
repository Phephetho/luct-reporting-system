import React, { useState, useEffect } from 'react';

const LecturerClasses = ({ user }) => {
    const [classes, setClasses] = useState([]);

    useEffect(() => {
        // Mock data for lecturer's classes
        setClasses([
            {
                id: 1,
                name: 'BIT Year 2 - Web Applications',
                course: 'Web Application Development',
                students: 45,
                schedule: 'Mon, Wed 14:00-16:00',
                venue: 'MM5',
                nextLecture: '2024-09-30'
            },
            {
                id: 2,
                name: 'DIT Year 1 - Programming',
                course: 'Programming Fundamentals',
                students: 60,
                schedule: 'Tue, Thu 10:00-12:00',
                venue: 'MM4',
                nextLecture: '2024-10-01'
            },
            {
                id: 3,
                name: 'BBIT Year 3 - Database Systems',
                course: 'Advanced Database Management',
                students: 35,
                schedule: 'Fri 09:00-12:00',
                venue: 'MM2',
                nextLecture: '2024-10-04'
            }
        ]);
    }, []);

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">
                                <i className="fas fa-users me-2"></i>
                                My Classes
                            </h4>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                {classes.map(cls => (
                                    <div key={cls.id} className="col-md-6 col-lg-4 mb-4">
                                        <div className="card h-100">
                                            <div className="card-header">
                                                <h6 className="mb-0">{cls.name}</h6>
                                            </div>
                                            <div className="card-body">
                                                <p><strong>Course:</strong> {cls.course}</p>
                                                <p><strong>Students:</strong> {cls.students}</p>
                                                <p><strong>Schedule:</strong> {cls.schedule}</p>
                                                <p><strong>Venue:</strong> {cls.venue}</p>
                                                <p><strong>Next Lecture:</strong> {new Date(cls.nextLecture).toLocaleDateString()}</p>
                                            </div>
                                            <div className="card-footer">
                                                <button className="btn btn-primary btn-sm me-2">
                                                    View Students
                                                </button>
                                                <button className="btn btn-success btn-sm">
                                                    Create Report
                                                </button>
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

export default LecturerClasses;