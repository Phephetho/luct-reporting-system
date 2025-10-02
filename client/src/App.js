import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ReportsList from './components/ReportsList';
import LecturerReportingForm from './components/LecturerReportingForm';

// Student Module
import StudentMonitoring from './components/StudentMonitoring';
import StudentRating from './components/StudentRating';

// Lecturer Module  
import LecturerClasses from './components/LecturerClasses';
import LecturerMonitoring from './components/LecturerMonitoring';

// Principal Lecturer Module
import PrincipalCourses from './components/PrincipalCourses';
import PrincipalFeedback from './components/PrincipalFeedback';

// Program Leader Module
import ProgramCourseManagement from './components/ProgramCourseManagement';

import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (token && userData) {
            setUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading LUCT Reporting System...</p>
            </div>
        );
    }

    return (
        <Router>
            <div className="App">
                <Routes>
                    {/* Authentication */}
                    <Route
                        path="/login"
                        element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" replace />}
                    />

                    {/* Main Dashboard */}
                    <Route
                        path="/dashboard"
                        element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" replace />}
                    />

                    {/* Reports */}
                    <Route
                        path="/reports"
                        element={user ? <ReportsList user={user} /> : <Navigate to="/login" replace />}
                    />

                    {/* Lecturer Data Entry */}
                    <Route
                        path="/create-report"
                        element={user && user.role === 'lecturer' ? <LecturerReportingForm user={user} /> : <Navigate to="/dashboard" replace />}
                    />

                    {/* STUDENT MODULE */}
                    <Route
                        path="/student/monitoring"
                        element={user && user.role === 'student' ? <StudentMonitoring user={user} /> : <Navigate to="/dashboard" replace />}
                    />
                    <Route
                        path="/student/rating"
                        element={user && user.role === 'student' ? <StudentRating user={user} /> : <Navigate to="/dashboard" replace />}
                    />

                    {/* LECTURER MODULE */}
                    <Route
                        path="/lecturer/classes"
                        element={user && user.role === 'lecturer' ? <LecturerClasses user={user} /> : <Navigate to="/dashboard" replace />}
                    />
                    <Route
                        path="/lecturer/monitoring"
                        element={user && user.role === 'lecturer' ? <LecturerMonitoring user={user} /> : <Navigate to="/dashboard" replace />}
                    />

                    {/* PRINCIPAL LECTURER MODULE */}
                    <Route
                        path="/principal/courses"
                        element={user && user.role === 'principal_lecturer' ? <PrincipalCourses user={user} /> : <Navigate to="/dashboard" replace />}
                    />
                    <Route
                        path="/principal/feedback"
                        element={user && user.role === 'principal_lecturer' ? <PrincipalFeedback user={user} /> : <Navigate to="/dashboard" replace />}
                    />

                    {/* PROGRAM LEADER MODULE */}
                    <Route
                        path="/program/courses"
                        element={user && user.role === 'program_leader' ? <ProgramCourseManagement user={user} /> : <Navigate to="/dashboard" replace />}
                    />

                    {/* Default Route */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;