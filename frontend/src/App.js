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

const STORAGE_KEY = 'aisizheng_identity';

function App() {
 const location = useLocation();
 const isShishi = location.pathname === '/shishi';
 const [showOverlay, setShowOverlay] = useState(null);

 useEffect(() => {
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
 }, []);

 const handleIdentityEnter = () => {
   setShowOverlay(false);
 };

 const handleSwitchIdentity = () => {
   clearIdentity();
   setShowOverlay(true);
 };

 // ShishiDebate renders fullscreen without identity overlay wrapper
 if (isShishi) return <ShishiDebate />;

 if (showOverlay === null) {
   return (
     <div style={{
       position: 'fixed', inset: 0,
       background: 'linear-gradient(135deg, #7a0000 0%, #4a0000 100%)',
       zIndex: 99999
     }} />
   );
 }

 return (
   <div className="min-h-screen">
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

export default App;
