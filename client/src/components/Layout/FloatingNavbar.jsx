import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, User, Trophy, Calendar, Users, Briefcase, 
  Menu, X, LogOut, Sparkles, ChevronDown 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const FloatingNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: "/dashboard", icon: Home, label: "Home" },
    { to: "/dashboard/leaderboard", icon: Trophy, label: "Leaderboard" },
    { to: "/dashboard/events", icon: Calendar, label: "Events" },
    { to: "/dashboard/teams", icon: Users, label: "Teams" },
    { to: "/dashboard/learning", icon: Briefcase, label: "Learn" },
  ];

  return (
    <>
      {/* Desktop Floating Navbar */}
      <nav className="glass-navbar hidden md:flex">
        <Link to="/dashboard" className="flex items-center gap-2 mr-4 group">
          <div className="w-8 h-8 rounded-lg bg-primary-gradient flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tight text-white">Campus<span className="gradient-campus">OS</span></span>
        </Link>

        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/dashboard"}
            className={({ isActive }) => 
              `relative px-4 py-2 text-sm font-bold transition-all duration-300 flex items-center gap-2 rounded-full
              ${isActive ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'text-text-secondary hover:text-white hover:bg-white/5'}`
            }
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </NavLink>
        ))}

        <div className="h-6 w-[1px] bg-white/10 mx-2" />

        <div className="flex items-center gap-3 ml-2">
          <Link to="/dashboard/profile" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden group-hover:border-campus-primary transition-colors">
              <img 
                src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'default'}`} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-sm font-bold text-text-primary group-hover:text-white transition-colors">
              {user?.name?.split(' ')[0] || 'User'}
            </span>
          </Link>
          
          <button 
            onClick={handleLogout}
            className="p-2 text-text-secondary hover:text-red-400 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="md:hidden fixed top-4 left-4 right-4 z-50">
        <div className="glass-panel rounded-2xl px-4 py-3 flex items-center justify-between border-white/20">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-gradient flex items-center justify-center">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-black text-white">Campus<span className="gradient-campus">OS</span></span>
          </Link>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 glass-panel rounded-xl border-white/10"
          >
            {isOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="mt-2 glass-panel rounded-2xl p-4 border-white/20 overflow-hidden"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => 
                      `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all
                      ${isActive ? 'bg-primary-gradient text-white' : 'text-text-secondary hover:bg-white/5 hover:text-white'}`
                    }
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </NavLink>
                ))}
                <div className="h-[1px] bg-white/10 my-2" />
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-400 hover:bg-red-400/10 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default FloatingNavbar;
