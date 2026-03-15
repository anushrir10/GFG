import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/Landing';
import LoginPage from './pages/Auth/Login';
import RegisterPage from './pages/Auth/Register';
import ProfilePage from './pages/Profile/Profile';
import LeaderboardPage from './pages/Leaderboard';
import EventsPage from './pages/Events';
import TeamFinderPage from './pages/TeamFinder';
import ChallengePage from './pages/Challenge';
import ResourcesPage from './pages/Resources';
import SkillMapPage from './pages/SkillMap';
import AboutPage from './pages/About';
import ClubUpdatesPage from './pages/ClubUpdates';
import ContactPage from './pages/Contact';
import EventRegistrationPage from './pages/EventRegistration';
import AdminDashboard from './pages/Admin/AdminDashboard';
import TeamRequestForm from './pages/TeamRequestForm';
import LearningHub from './pages/LearningHub';
import ContestCalendar from './pages/ContestCalendar';
import RegistrationSuccess from './pages/RegistrationSuccess';
import AvatarBuilder from './pages/AvatarBuilder';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="teams" element={<TeamFinderPage />} />
          <Route path="teams/request/:teamId" element={<TeamRequestForm />} />
          <Route path="challenges" element={<ChallengePage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="skillmap" element={<SkillMapPage />} />
          <Route path="learning" element={<LearningHub />} />
          <Route path="contests" element={<ContestCalendar />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="updates" element={<ClubUpdatesPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="events/register/:eventId" element={<EventRegistrationPage />} />
          <Route path="events/success" element={<RegistrationSuccess />} />
          <Route path="avatar-builder" element={<AvatarBuilder />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <Router>
      <AuthProvider>
        <div className="relative min-h-screen bg-[#121212] text-white overflow-x-hidden">
          
          {/* Effect 5: Floating Background Light Effect (Global) */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[10%] left-[20%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#00a651]/5 rounded-full blur-[120px] animate-drift-1" />
            <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-[#00a651]/5 rounded-full blur-[100px] animate-drift-2" />
          </div>

          {/* Effect 1: Cursor Glow Interaction */}
          {!isMobile && (
            <div 
              className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
              style={{
                background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 166, 81, 0.05), transparent 40%)`
              }}
            />
          )}

          <div className="relative z-10">
            <AnimatedRoutes />
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
