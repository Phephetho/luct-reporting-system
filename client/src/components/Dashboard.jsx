import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    const getRoleSpecificLinks = () => {
        const baseLinks = [
            { path: '/reports', label: 'View Reports', icon: '📋', color: 'primary' }
        ];

        const roleLinks = {
            student: [
                { path: '/student/monitoring', label: 'Progress Monitoring', icon: '📊', color: 'success' },
                { path: '/student/rating', label: 'Rate Lectures', icon: '⭐', color: 'warning' }
            ],
            lecturer: [
                { path: '/create-report', label: 'Create Report', icon: '📝', color: 'success' },
                { path: '/lecturer/classes', label: 'My Classes', icon: '👥', color: 'info' },
                { path: '/lecturer/monitoring', label: 'Monitoring', icon: '📈', color: 'secondary' }
            ],
            principal_lecturer: [
                { path: '/principal/courses', label: 'View Courses', icon: '📚', color: 'info' },
                { path: '/principal/feedback', label: 'Reports Feedback', icon: '💬', color: 'warning' }
            ],
            program_leader: [
                { path: '/program/courses', label: 'Course Management', icon: '⚙️', color: 'success' }
            ]
        };

        return [...baseLinks, ...(roleLinks[user.role] || [])];
    };

    const getRoleStats = () => {
        const stats = {
            student: [
                { title: 'Courses', value: '5', color: 'primary' },
                { title: 'Assignments', value: '12/15', color: 'success' },
                { title: 'Attendance', value: '85%', color: 'info' },
                { title: 'Average Grade', value: 'B+', color: 'warning' }
            ],
            lecturer: [
                { title: 'Classes', value: '3', color: 'primary' },
                { title: 'Reports', value: '15', color: 'success' },
                { title: 'Students', value: '140', color: 'info' },
                { title: 'Pending', value: '2', color: 'warning' }
            ],
            principal_lecturer: [
                { title: 'Courses', value: '8', color: 'primary' },
                { title: 'Lectures', value: '25', color: 'success' },
                { title: 'Feedback', value: '12', color: 'info' },
                { title: 'Pending', value: '5', color: 'warning' }
            ],
            program_leader: [
                { title: 'Programs', value: '3', color: 'primary' },
                { title: 'Courses', value: '15', color: 'success' },
                { title: 'Lecturers', value: '35', color: 'info' },
                { title: 'Students', value: '450', color: 'warning' }
            ]
        };

        return stats[user.role] || stats.lecturer;
    };

    return (
        <div className="dashboard">
            {/* Navigation */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
                <div className="container-fluid">
                    <span className="navbar-brand">
                        <i className="fas fa-graduation-cap me-2"></i>
                        LUCT Reporting System
                    </span>
                    <div className="d-flex align-items-center">
                        <span className="text-light me-3">
                            Welcome, <strong>{user.name}</strong>
                            <span className="badge bg-light text-dark ms-2">
                                {user.role.replace('_', ' ')}
                            </span>
                        </span>
                        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h3 className="card-title">Dashboard</h3>
                                <p className="text-muted">
                                    {user.role === 'student' && 'Track your academic progress and rate lectures'}
                                    {user.role === 'lecturer' && 'Manage your classes and submit lecture reports'}
                                    {user.role === 'principal_lecturer' && 'Monitor courses and provide feedback'}
                                    {user.role === 'program_leader' && 'Manage programs and course assignments'}
                                </p>

                                {/* Quick Stats */}
                                <div className="row mb-4">
                                    {getRoleStats().map((stat, index) => (
                                        <div key={index} className="col-md-3 mb-3">
                                            <div className={`card text-white bg-${stat.color}`}>
                                                <div className="card-body text-center">
                                                    <h5>{stat.title}</h5>
                                                    <h3>{stat.value}</h3>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Module Navigation */}
                                <h5>Quick Actions</h5>
                                <div className="row">
                                    {getRoleSpecificLinks().map((link, index) => (
                                        <div key={index} className="col-md-3 mb-3">
                                            <button
                                                className={`btn btn-${link.color} w-100 h-100 py-3`}
                                                onClick={() => navigate(link.path)}
                                            >
                                                <div style={{ fontSize: '2rem' }}>{link.icon}</div>
                                                {link.label}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;