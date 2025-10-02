import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleDemoLogin = (role) => {
        const demoUsers = {
            lecturer: {
                id: 1,
                email: 'lecturer@luct.ac.ls',
                name: 'Liteboho Lecturer',
                role: 'lecturer',
                faculty: 'Faculty of ICT'
            },
            student: {
                id: 2,
                email: 'student@luct.ac.ls',
                name: 'Rethabile Student',
                role: 'student',
                faculty: 'Faculty of ICT'
            },
            principal_lecturer: {
                id: 3,
                email: 'principal@luct.ac.ls',
                name: 'Mrs Thakane Principal',
                role: 'principal_lecturer',
                faculty: 'Faculty of ICT'
            },
            program_leader: {
                id: 4,
                email: 'programleader@luct.ac.ls',
                name: 'Mr Thamae ProgramLeader',
                role: 'program_leader',
                faculty: 'Faculty of ICT'
            }
        };

        localStorage.setItem('token', 'demo-jwt-token-' + role);
        localStorage.setItem('user', JSON.stringify(demoUsers[role]));
        setUser(demoUsers[role]);
        navigate('/dashboard');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // For demo, use the lecturer credentials for form login
        handleDemoLogin('lecturer');
    };

    return (
        <div className="container-fluid login-page">
            <div className="row justify-content-center align-items-center min-vh-100">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow">
                        <div className="card-body p-5">
                            <h2 className="text-center mb-4 text-primary">
                                <i className="fas fa-graduation-cap me-2"></i>
                                LUCT Reporting System
                            </h2>

                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="Enter your password"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 mb-3"
                                    disabled={loading}
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </form>

                            <div className="demo-section">
                                <hr />
                                <p className="text-center text-muted mb-3">Quick Demo Login:</p>
                                <div className="row g-2">
                                    <div className="col-6">
                                        <button
                                            className="btn btn-outline-primary w-100 btn-sm"
                                            onClick={() => handleDemoLogin('lecturer')}
                                        >
                                            👨‍🏫 Lecturer
                                        </button>
                                    </div>
                                    <div className="col-6">
                                        <button
                                            className="btn btn-outline-success w-100 btn-sm"
                                            onClick={() => handleDemoLogin('student')}
                                        >
                                            👨‍🎓 Student
                                        </button>
                                    </div>
                                    <div className="col-6">
                                        <button
                                            className="btn btn-outline-warning w-100 btn-sm"
                                            onClick={() => handleDemoLogin('principal_lecturer')}
                                        >
                                            👩‍🏫 Principal Lecturer
                                        </button>
                                    </div>
                                    <div className="col-6">
                                        <button
                                            className="btn btn-outline-info w-100 btn-sm"
                                            onClick={() => handleDemoLogin('program_leader')}
                                        >
                                            👨‍💼 Program Leader
                                        </button>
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

export default Login;