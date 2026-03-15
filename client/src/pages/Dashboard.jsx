import React, { useState } from 'react';
import { Flame, Award, Calendar, Users, TrendingUp, Zap, ChevronRight, Activity, MessageSquare, UserPlus, X, Send } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

// Icons for the demo
const SparkleIcon = () => <Zap className="w-4 h-4 text-amber-500" />;
const CodeIcon = () => <TrendingUp className="w-4 h-4 text-sky-500" />;

const Dashboard = () => {
  const { user, loading } = useAuth();
  const [followedUsers, setFollowedUsers] = useState({});
  const [chatUser, setChatUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const handleFollow = (username) => {
    setFollowedUsers(prev => ({ ...prev, [username]: 'sending' }));
    setTimeout(() => {
        setFollowedUsers(prev => ({ ...prev, [username]: 'sent' }));
    }, 1500);
  };

  const openChat = (coder) => {
    setChatUser(coder);
    setMessages([
        { text: `Hey, I'm ${coder.name}! Ready to code?`, sender: 'them' }
    ]);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages(prev => [...prev, { text: newMessage, sender: 'me' }]);
    setNewMessage('');
    // Auto-reply for demo
    setTimeout(() => {
        setMessages(prev => [...prev, { text: "That sounds awesome! Let's build it.", sender: 'them' }]);
    }, 1000);
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-gfg-primary/20 border-t-gfg-primary rounded-full"
            />
            <p className="text-gfg-text-muted font-bold tracking-widest uppercase text-xs">Syncing Hub...</p>
        </div>
    </div>
  );

  if (!user) return <div className="text-white p-8">Please login to view your dashboard.</div>;

    // Calculate rank based on points (1 XP = 1 rank drop, starting from #2000)
    // If 0 XP and 0 streak, user is 'Unranked'
    const rankValue = (user.points === 0 && user.currentStreak === 0) ? 'Unranked' : `#${Math.max(1, 2000 - (user.points || 0) * 2 - (user.currentStreak || 0) * 10)}`;

    const stats = [
    { label: 'Current Streak', value: `${user.currentStreak || 0}`, unit: 'Days', icon: <Flame className="w-5 h-5 text-rose-500" />, sub: `Best: ${user.longestStreak || 0}`, color: "rose" },
    { label: 'Campus Rank', value: rankValue, unit: '', icon: <Activity className="w-5 h-5 text-sky-500" />, sub: rankValue === 'Unranked' ? 'Complete challenges to rank up' : 'Top 5% in campus', color: "sky" },
    { label: 'XP Points', value: (user.points || 0).toLocaleString(), unit: 'XP', icon: <Zap className="w-5 h-5 text-amber-500" />, sub: '+120 this week', color: "amber" },
    { label: 'Network', value: '3', unit: 'Teams', icon: <Users className="w-5 h-5 text-emerald-500" />, sub: '2 new requests', color: "emerald" },
  ];

  const recentActivity = [
    { day: 'Mon', problems: 4 },
    { day: 'Tue', problems: 6 },
    { day: 'Wed', problems: 3 },
    { day: 'Thu', problems: 8 },
    { day: 'Fri', problems: 5 },
    { day: 'Sat', problems: 2 },
    { day: 'Sun', problems: 4 },
  ];

  const recommendations = [
    { title: 'Generative AI Workshop', date: 'Oct 20', points: 100, icon: <SparkleIcon /> },
    { title: 'Advanced React Patterns', date: 'Oct 22', points: 150, icon: <CodeIcon /> },
  ];

  return (
    <div className="space-y-10 pb-20 relative px-4">
      {/* Animated Background: Drifting Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-gradient-to-tr from-[#00a651]/10 to-transparent rounded-full blur-[80px] animate-drift-1" />
          <div className="absolute top-[60%] right-[10%] w-[35vw] h-[35vw] max-w-[400px] max-h-[400px] bg-gradient-to-bl from-[#00a651]/5 to-transparent rounded-full blur-[100px] animate-drift-2" />
          <div className="absolute top-[10%] right-[20%] w-[25vw] h-[25vw] max-w-[300px] max-h-[300px] bg-gradient-to-br from-[#00a651]/8 to-transparent rounded-full blur-[60px] animate-drift-3" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10"
      >
        <div className="flex items-center gap-6">
            <div className="relative">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-[2rem] bg-white/5 flex items-center justify-center border border-white/10 overflow-hidden shadow-2xl shadow-gfg-primary/20">
                    <img 
                        src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'Explorer'}`} 
                        alt="Avatar" 
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gfg-primary border-4 border-gfg-dark rounded-full shadow-lg" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                Welcome back, <span className="gradient-green">{user?.name?.split(' ')[0] || "Explorer"}</span>!
              </h1>
              <p className="text-gfg-text-muted mt-1 font-medium italic">Your coding empire is thriving. Ready for more?</p>
            </div>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-1.5 bg-gfg-primary/10 border border-gfg-primary/20 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gfg-primary shadow-[0_0_8px_rgba(0,166,81,1)]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gfg-primary">Pro Status</span>
          </div>
          <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Level 12</span>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="relative overflow-hidden glass-card glass-card-hover p-6 group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white/5 rounded-xl group-hover:bg-gfg-primary/10 transition-colors">
                {stat.icon}
              </div>
              <div className="text-[10px] font-black text-white/20 uppercase tracking-widest group-hover:text-gfg-primary/40 transition-colors">
                Metric
              </div>
            </div>
            <div>
              <p className="text-gfg-text-muted text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-black text-white tracking-tight">{stat.value}</h4>
                <span className="text-xs font-bold text-gfg-text-muted">{stat.unit}</span>
              </div>
              <p className="text-[10px] text-white/30 font-bold mt-2 tracking-wide uppercase">{stat.sub}</p>
            </div>
            {/* Background Accent */}
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-gfg-primary/5 rounded-full blur-2xl pointer-events-none group-hover:bg-gfg-primary/10 transition-colors" />
          </motion.div>
        ))}
      </div>

      {/* Campus Achievements: Top Coders of the Month */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10"
      >
        <div className="flex items-center gap-3 mb-8">
            <Award className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-black text-white px-2">Campus <span className="gradient-green">Achievements</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
                { name: "austin_gfg", points: "15.4k", rank: 1, badge: "Master Coder", color: "from-amber-400 to-amber-600", gender: "male" },
                { name: "abina_codez", points: "12.1k", rank: 2, badge: "Problem Solver", color: "from-zinc-300 to-zinc-500", gender: "female" },
                { name: "aswin_builds", points: "10.5k", rank: 3, badge: "Rising Star", color: "from-orange-400 to-orange-700", gender: "male" },
                { name: "achu_logic", points: "9.2k", rank: 4, badge: "Elite Logic", color: "from-emerald-400 to-emerald-700", gender: "female" }
            ].map((coder, i) => (
                <motion.div 
                    key={i}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="glass-card p-8 text-center relative overflow-hidden group border-white/5"
                >
                    <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r ${coder.color} rounded-b-full shadow-[0_0_15px_rgba(0,0,0,0.5)]`} />
                    
                    <div className="relative mb-6">
                        <div className="w-20 h-20 rounded-2xl bg-white/5 mx-auto flex items-center justify-center border border-white/10 group-hover:border-gfg-primary/30 transition-colors rotate-3 group-hover:rotate-0 duration-500 overflow-hidden">
                             <img 
                                src={`https://api.dicebear.com/7.x/lorelei/svg?seed=${coder.name}&flip=${coder.gender === 'female'}`} 
                                alt={coder.name}
                                className="w-16 h-16 object-cover"
                            />
                        </div>
                        <div className={`absolute -bottom-2 right-[30%] w-8 h-8 rounded-lg bg-gradient-to-br ${coder.color} flex items-center justify-center text-white font-black text-xs shadow-lg border-2 border-gfg-dark`}>
                            {coder.rank}
                        </div>
                    </div>

                    <h3 className="text-lg font-black text-white mb-1 group-hover:text-gfg-primary transition-colors">@{coder.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gfg-text-muted mb-4">{coder.badge}</p>
                    
                    <div className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5 group-hover:border-gfg-primary/20 transition-all mb-6">
                        <Zap size={12} className="text-amber-500" />
                        <span className="text-xs font-black text-white">{coder.points} XP</span>
                    </div>

                    <div className="flex gap-2">
                        <button 
                            onClick={() => handleFollow(coder.name)}
                            disabled={followedUsers[coder.name]}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                                followedUsers[coder.name] === 'sent' 
                                ? 'bg-gfg-primary/20 text-gfg-primary border border-gfg-primary/30' 
                                : 'bg-white/5 text-zinc-400 border border-white/10 hover:bg-gfg-primary hover:text-white hover:border-gfg-primary'
                            }`}
                        >
                            {followedUsers[coder.name] === 'sending' ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Activity size={12} /></motion.div>
                            ) : followedUsers[coder.name] === 'sent' ? (
                                <>Request Sent</>
                            ) : (
                                <><UserPlus size={12} /> Follow</>
                            )}
                        </button>
                        <button 
                            onClick={() => openChat(coder)}
                            className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 text-zinc-400 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all"
                        >
                            <MessageSquare size={12} /> Message
                        </button>
                    </div>

                    {/* Decorative bits */}
                    <div className={`absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br ${coder.color} opacity-0 group-hover:opacity-10 rounded-full blur-xl transition-opacity`} />
                </motion.div>
            ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Activity Chart */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-card p-8 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 relative z-10">
            <div>
              <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                <Activity className="w-5 h-5 text-gfg-primary" />
                Performance Matrix
              </h3>
              <p className="text-xs text-gfg-text-muted font-medium mt-1 uppercase tracking-widest">Weekly solve metrics</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase transition-colors hover:bg-white/10 text-zinc-400">Export</button>
              <select className="bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-black uppercase rounded-lg px-3 py-1.5 outline-none cursor-pointer hover:bg-white/10 transition-colors">
                <option>This Week</option>
                <option>Last Week</option>
              </select>
            </div>
          </div>
          <div className="h-72 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={recentActivity}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00a651" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#00a651" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="day" 
                  stroke="rgba(255,255,255,0.1)" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 900}} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.03)', radius: 8}}
                  contentStyle={{ 
                    backgroundColor: 'rgba(10,10,10,0.8)', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '12px',
                    backdropBlur: '12px',
                    padding: '12px'
                  }} 
                  itemStyle={{ color: '#00a651', fontWeight: 900, fontSize: '12px' }}
                />
                <Bar dataKey="problems" radius={[6, 6, 0, 0]} barSize={40}>
                  {recentActivity.map((entry, index) => (
                    <Cell 
                        key={`cell-${index}`} 
                        fill={index === recentActivity.length - 1 ? '#00a651' : 'url(#barGradient)'} 
                        className="transition-all duration-300"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recommended for You */}
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-8 flex flex-col"
        >
          <div className="mb-8">
            <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                <Zap className="w-5 h-5 text-amber-500" />
                Hot Quests
            </h3>
            <p className="text-xs text-gfg-text-muted font-medium mt-1 uppercase tracking-widest">Boost your rank</p>
          </div>
          <div className="space-y-4 flex-1">
            {recommendations.map((rec, i) => (
              <motion.div 
                key={i} 
                whileHover={{ x: 5 }}
                className="group relative glass-card border-none bg-white/[0.03] p-5 rounded-2xl cursor-pointer hover:bg-white/[0.06] transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-white group-hover:text-gfg-primary transition-colors leading-tight">{rec.title}</h4>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-gfg-text-muted">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{rec.date}</span>
                  </div>
                  <span className="text-[10px] font-black text-gfg-primary bg-gfg-primary/10 px-2 py-0.5 rounded-full border border-gfg-primary/20">+{rec.points} XP</span>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-10 py-3.5 btn-premium text-xs tracking-[0.2em] font-black uppercase">
            View All Quests
          </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Team Invitations */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-8"
        >
           <h3 className="text-xl font-black text-white tracking-tight mb-8">Base Communications</h3>
           <div className="space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white/[0.02] p-5 rounded-2xl border border-white/5 group hover:border-gfg-primary/20 transition-all">
                 <div className="flex items-center gap-4 mb-4 sm:mb-0">
                    <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center text-lg font-black text-white shadow-lg shadow-sky-500/10">JD</div>
                    <div>
                       <p className="text-sm font-bold text-white leading-tight">Jordan <span className="text-gfg-text-muted font-medium">requested to join</span> <span className="text-sky-400">Team Alpha</span></p>
                       <p className="text-[10px] text-zinc-600 font-bold uppercase mt-1 tracking-widest">2 hours ago</p>
                    </div>
                 </div>
                 <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none px-5 py-2 bg-gfg-primary/10 text-gfg-primary border border-gfg-primary/20 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gfg-primary hover:text-white transition-all">Accept</button>
                    <button className="flex-1 sm:flex-none px-5 py-2 bg-white/5 text-zinc-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all">Ignore</button>
                 </div>
              </div>
           </div>
        </motion.div>

        {/* Challenge Preview */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="relative overflow-hidden group glass-card p-10 flex flex-col justify-center border-gfg-primary/20"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gfg-primary/10 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none group-hover:bg-gfg-primary/20 transition-colors duration-500" />
            
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-gfg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg">Live Objective</span>
                    <span className="text-[10px] text-gfg-primary font-black uppercase tracking-widest">+50 XP</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white mb-3">Daily Coding Protocol</h3>
                <p className="text-sm text-gfg-text-muted mb-8 max-w-sm font-medium">Solve <span className="text-white">"Find the Duplicates in an Array"</span> and strengthen your domain authority.</p>
                <button className="w-fit flex items-center gap-3 group/btn">
                    <span className="btn-premium px-8">Deploy Solution</span>
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group-hover/btn:bg-gfg-primary/10 transition-all">
                        <ChevronRight className="w-5 h-5 text-white group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                </button>
            </div>
            
            <Award className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5 transform rotate-12 group-hover:rotate-6 group-hover:scale-110 transition-all duration-700 opacity-20" />
        </motion.div>
      </div>
      <AnimatePresence>
        {chatUser && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="w-full max-w-lg glass-card overflow-hidden shadow-2xl border-gfg-primary/20"
                >
                    {/* Modal Header */}
                    <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                                <img 
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chatUser.name}&gender=${chatUser.gender === 'male' ? 'male' : 'female'}`} 
                                    alt={chatUser.name}
                                    className="w-10 h-10 object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="text-white font-black tracking-tight">@{chatUser.name}</h3>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gfg-primary shadow-[0_0_5px_#00a651]" />
                                    <span className="text-[10px] font-bold text-gfg-primary uppercase tracking-widest">Online</span>
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => setChatUser(null)}
                            className="p-2 hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Message Thread */}
                    <div className="h-80 overflow-y-auto p-6 space-y-4 bg-black/20">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-medium leading-relaxed ${
                                    msg.sender === 'me' 
                                    ? 'bg-gfg-primary text-white rounded-tr-none shadow-lg shadow-gfg-primary/10' 
                                    : 'bg-white/5 text-zinc-300 border border-white/5 rounded-tl-none'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <form onSubmit={sendMessage} className="p-6 border-t border-white/5 flex gap-3 bg-white/[0.02]">
                        <input 
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type an encrypted message..."
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-gfg-primary/50 transition-colors"
                        />
                        <button 
                            type="submit"
                            className="w-12 h-12 bg-gfg-primary text-white rounded-xl flex items-center justify-center hover:bg-gfg-primary/80 transition-all active:scale-95 shadow-lg shadow-gfg-primary/20"
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
