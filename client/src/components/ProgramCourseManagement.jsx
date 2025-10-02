import React, { useState, useEffect } from 'react';

const ProgramCourseManagement = ({ user }) => {
    const [courses, setCourses] = useState([]);
    const [lecturers, setLecturers] = useState([]);
    const [showAddCourse, setShowAddCourse] = useState(false);
    const [newCourse, setNewCourse] = useState({
        code: '',
        name: '',
        semester: '',
        credits: '',
        stream: 'ICT'
    });

    useEffect(() => {
        // Mock data
        setCourses([
            {
                id: 1,
                code: 'DIT101',
                name: 'Diploma in Information Technology',
                lecturer: 'John Lecturer',
                semester: 1,
                credits: 3,
                status: 'Active'
            },
            {
                id: 2,
                code: 'DBIT201',
                name: 'Diploma in Business Information Technology',
                lecturer: 'Jane Professor',
                semester: 2,
                credits: 3,
                status: 'Active'
            },
            {
                id: 3,
                code: 'BBIT301',
                name: 'BSc Degree in Business Information Technology',
                lecturer: 'Bob Instructor',
                semester: 3,
                credits: 4,
                status: 'Active'
            }
        ]);

        setLecturers([
            { id: 1, name: 'Mrs Manapo Lecturer', email: 'manapo@luct.ac.ls' },
            { id: 2, name: 'Mr Mokhachane', email: 'mokhachane@luct.ac.ls' },
            { id: 3, name: 'Mr Moopisa', email: 'moopisa@luct.ac.ls' }
        ]);
    }, []);

    const handleAddCourse = () => {
        if (!newCourse.code || !newCourse.name || !newCourse.semester) {
            alert('Please fill in all required fields');
            return;
        }

        const course = {
            id: courses.length + 1,
            ...newCourse,
            lecturer: 'Unassigned',
            status: 'Active'
        };

        setCourses(prev => [...prev, course]);
        setShowAddCourse(false);
        setNewCourse({ code: '', name: '', semester: '', credits: '', stream: 'ICT' });
        alert('Course added successfully!');
    };

    const assignLecturer = (courseId, lecturerId) => {
        const lecturer = lecturers.find(l => l.id === lecturerId);
        setCourses(prev =>
            prev.map(course =>
                course.id === courseId
                    ? { ...course, lecturer: lecturer.name }
                    : course
            )
        );
        alert(`Lecturer ${lecturer.name} assigned successfully!`);
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                            <h4 className="mb-0">
                                <i className="fas fa-cogs me-2"></i>
                                Course Management
                            </h4>
                            <button
                                className="btn btn-light btn-sm"
                                onClick={() => setShowAddCourse(true)}
                            >
                                <i className="fas fa-plus me-1"></i>Add Course
                            </button>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Course Code</th>
                                            <th>Course Name</th>
                                            <th>Lecturer</th>
                                            <th>Semester</th>
                                            <th>Credits</th>
                                            <th>Stream</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {courses.map(course => (
                                            <tr key={course.id}>
                                                <td><strong>{course.code}</strong></td>
                                                <td>{course.name}</td>
                                                <td>
                                                    <select
                                                        className="form-select form-select-sm"
                                                        value={lecturers.findIndex(l => l.name === course.lecturer) + 1 || ''}
                                                        onChange={(e) => assignLecturer(course.id, parseInt(e.target.value))}
                                                    >
                                                        <option value="">Assign Lecturer</option>
                                                        {lecturers.map(lecturer => (
                                                            <option key={lecturer.id} value={lecturer.id}>
                                                                {lecturer.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td>Semester {course.semester}</td>
                                                <td>{course.credits}</td>
                                                <td>{course.stream}</td>
                                                <td>
                                                    <span className="badge bg-success">{course.status}</span>
                                                </td>
                                                <td>
                                                    <button className="btn btn-primary btn-sm me-1">
                                                        Edit
                                                    </button>
                                                    <button className="btn btn-danger btn-sm">
                                                        Delete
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

            {/* Add Course Modal */}
            {showAddCourse && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Add New Course</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowAddCourse(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Course Code *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={newCourse.code}
                                        onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                                        placeholder="e.g., DIT101"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Course Name *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={newCourse.name}
                                        onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                                        placeholder="e.g., Diploma in Information Technology"
                                    />
                                </div>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">Semester *</label>
                                            <select
                                                className="form-select"
                                                value={newCourse.semester}
                                                onChange={(e) => setNewCourse({ ...newCourse, semester: e.target.value })}
                                            >
                                                <option value="">Select Semester</option>
                                                {[1, 2, 3, 4, 5, 6].map(sem => (
                                                    <option key={sem} value={sem}>Semester {sem}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">Credits</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                value={newCourse.credits}
                                                onChange={(e) => setNewCourse({ ...newCourse, credits: e.target.value })}
                                                placeholder="3"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Stream</label>
                                    <select
                                        className="form-select"
                                        value={newCourse.stream}
                                        onChange={(e) => setNewCourse({ ...newCourse, stream: e.target.value })}
                                    >
                                        <option value="ICT">Information & Communication Technology</option>
                                        <option value="Business">Business</option>
                                        <option value="Creative">Creative Media</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowAddCourse(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleAddCourse}
                                >
                                    Add Course
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProgramCourseManagement;