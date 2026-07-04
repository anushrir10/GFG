import { NavLink, useNavigate, Link } from 'react-router-dom';
import { Home, User, BarChart2, Calendar, Users, Target, BookOpen, LogOut, ChevronRight, Trophy, Info, MessageSquare, Newspaper, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getNavLinkClass = ({ isActive }) =>
    `group relative flex items-center px-4 py-3 rounded-xl transition-all duration-300 ${
      isActive 
        ? 'bg-campus-primary/20 text-campus-primary shadow-lg shadow-campus-primary/10' 
        : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`;

  return (
    <aside className="hidden md:flex flex-col w-72 h-full px-6 py-10 overflow-hidden border-r border-white/5 bg-campus-bg-darker/60 backdrop-blur-3xl fixed z-20">
      <div className="flex items-center mb-10 px-2">
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
        >
            <Link 
                to="/" 
                className="group flex items-center gap-3 focus:outline-none"
            >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-campus-primary to-campus-secondary flex items-center justify-center shadow-lg shadow-campus-primary/20 group-hover:scale-110 transition-transform duration-300">
                    <Sparkles className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black text-white tracking-tight">
                    <span className="gradient-campus">Campus</span><span className="text-white/90">OS</span>
                </h2>
            </Link>
        </motion.div>
      </div>

      <div className="flex flex-col justify-between flex-1 overflow-y-auto no-scrollbar">
        <nav className="space-y-1.5">
          {[
            { to: "/dashboard", icon: Home, label: "Dashboard", end: true },
            { to: "/dashboard/profile", icon: User, label: "Profile" },
            { to: "/dashboard/avatar-builder", icon: Sparkles, label: "Avatar Builder" },
            { to: "/dashboard/leaderboard", icon: BarChart2, label: "Leaderboard" },
            { to: "/dashboard/events", icon: Calendar, label: "Events" },
            { to: "/dashboard/teams", icon: Users, label: "Team Finder" },
            { to: "/dashboard/learning", icon: BookOpen, label: "Learning Hub" },
            { to: "/dashboard/contests", icon: Trophy, label: "Contests" },
            { to: "/dashboard/challenges", icon: Target, label: "Challenges" },
            { to: "/dashboard/skillmap", icon: BarChart2, label: "Skill Map" },
            { to: "/dashboard/updates", icon: Newspaper, label: "Club Updates" },
            { to: "/dashboard/about", icon: Info, label: "About GFG" },
            { to: "/dashboard/contact", icon: MessageSquare, label: "Contact Us" },
            { to: "/dashboard/resources", icon: BookOpen, label: "Resources" },
            { to: "/dashboard/admin", icon: Target, label: "Admin Panel" },
          ].map((item) => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              end={item.end} 
              className={getNavLinkClass}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-campus-primary' : 'text-inherit'}`} />
                  <span className="ml-4 font-bold tracking-wide text-sm">{item.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-active"
                      className="absolute left-0 w-1 h-6 bg-campus-primary rounded-r-full shadow-[0_0_10px_#6366F1]"
                    />
                  )}
                  <ChevronRight className={`ml-auto w-4 h-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 ${isActive ? 'text-campus-primary' : ''}`} />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-8">
            <div className="glass-card p-4 border-white/5 bg-white/[0.03] mb-4 hover:bg-white/[0.06] transition-colors">
                <div className="flex items-center">
                    <div className="relative">
                        <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 overflow-hidden shadow-lg">
                            <img 
                                src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'default'}`} 
                                alt="Profile" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-campus-secondary border-2 border-campus-bg-darker rounded-full shadow-[0_0_8px_#22D3EE]"></div>
                    </div>
                    <div className="ml-3 overflow-hidden">
                        <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
                        <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Student</p>
                    </div>
                </div>
            </div>
            
            <motion.button 
                whileHover={{ x: 5 }}
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-3 text-slate-400 hover:text-red-400 transition-colors group"
            >
                <LogOut className="w-5 h-5 mr-3 transition-transform group-hover:rotate-12" />
                <span className="font-bold text-xs tracking-widest uppercase">Sign Out</span>
            </motion.button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
