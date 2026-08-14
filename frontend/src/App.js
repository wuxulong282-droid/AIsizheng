import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SceneBackground from './components/SceneBackground';
import Home from './pages/Home';
import ThoughtTeacher from './pages/ThoughtTeacher';
import RedTimeMachine from './pages/RedTimeMachine';
import TreeHole from './pages/TreeHole';
import EduWorkshop from './pages/EduWorkshop';
import Dashboard from './pages/Dashboard';
import ShishiDebate from './pages/ShishiDebate';
import IdentitySelect, { clearIdentity } from './components/IdentitySelect';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { AuthProvider } from './context/AuthContext';
import AdminUsers from './pages/AdminUsers';
import CoursePlayer from './pages/CoursePlayer';
import ScrollToTop from './components/ScrollToTop';

const STORAGE_KEY = 'aisizheng_identity';

function AppContent() {
    const location = useLocation();
    const [showOverlay, setShowOverlay] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        try {
            const val = localStorage.getItem(STORAGE_KEY);
            if (val === 'student' || val === 'teacher') {
                setShowOverlay(false);
            } else {
                setShowOverlay(true);
            }
        } catch (_) {
            setShowOverlay(true);
        }
    }, [location.pathname]);

    const handleIdentityEnter = () => {
        setShowOverlay(false);
    };

    const handleSwitchIdentity = () => {
        clearIdentity();
        setShowOverlay(true);
    };

    if (showOverlay === null) {
        return (
            <div style={{
                position: 'fixed', inset: 0,
                background: 'linear-gradient(135deg, #fff5f5 0%, #fffaf0 100%)',
                zIndex: 99999
            }} />
        );
    }

    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #fff5f5 0%, #fffaf0 100%)' }}>
            <ScrollToTop />
            <SceneBackground />
            <Navbar onSwitchIdentity={handleSwitchIdentity} />
            <div className="relative z-10">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/teacher" element={<ThoughtTeacher />} />
                    <Route path="/redtime" element={<RedTimeMachine />} />
                    <Route path="/treehole" element={<TreeHole />} />
                    <Route path="/eduworkshop" element={<EduWorkshop />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/shishi" element={<ShishiDebate />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                    <Route path="/course/:id" element={<CoursePlayer />} />
                </Routes>
            </div>

            <div style={{
                display: showOverlay ? 'flex' : 'none',
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                zIndex: 99999
            }}>
                <IdentitySelect onEnter={handleIdentityEnter} />
            </div>
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;