import React, { useState, useEffect } from 'react';

const PrincipalCourses = ({ user }) => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        // Mock data for courses under principal lecturer's stream
        setCourses([
            {
                id: 1,
                code: 'DIT101',
                name: 'Diploma in Information Technology',
                lecturer: 'Ntate Kapela Lecturer',
                students: 145,
                semester: 2,
                status: 'Active',
                lecturesThisWeek: 3
            },
            {
                id: 2,
                code: 'DBIT201',
                name: 'Diploma in Business IT',
                lecturer: ' Mrs Mathe',
                students: 120,
                semester: 2,
                status: 'Active',
                lecturesThisWeek: 2
            },
            {
                id: 3,
                code: 'BBIT301',
                name: 'BSc Business Information Technology',
                lecturer: 'Mr Macheli Instructor',
                students: 85,
                semester: 3,
                status: 'Active',
                lecturesThisWeek: 4
            }
        ]);
    }, []);

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-info text-white">
                            <h4 className="mb-0">
                                <i className="fas fa-book me-2"></i>
                                Courses Under My Stream
                            </h4>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Course Code</th>
                                            <th>Course Name</th>
                                            <th>Lecturer</th>
                                            <th>Students</th>
                                            <th>Semester</th>
                                            <th>Status</th>
                                            <th>Lectures This Week</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {courses.map(course => (
                                            <tr key={course.id}>
                                                <td><strong>{course.code}</strong></td>
                                                <td>{course.name}</td>
                                                <td>{course.lecturer}</td>
                                                <td>{course.students}</td>
                                                <td>Semester {course.semester}</td>
                                                <td>
                                                    <span className="badge bg-success">{course.status}</span>
                                                </td>
                                                <td>{course.lecturesThisWeek}</td>
                                                <td>
                                                    <button className="btn btn-primary btn-sm me-1">
                                                        View Lectures
                                                    </button>
                                                    <button className="btn btn-warning btn-sm">
                                                        Monitor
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

export default PrincipalCourses;