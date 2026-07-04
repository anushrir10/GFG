import React, { useState } from 'react';
import { Flame, Award, Calendar, Users, TrendingUp, Zap, ChevronRight, Activity, MessageSquare, UserPlus, X, Send, Sparkles, Target, ShieldCheck, Globe, Cpu } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import PrimaryButton from '../components/UI/PrimaryButton';

const Dashboard = () => {
  const { user, loading } = useAuth();
  const [chatUser, setChatUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const openChat = (coder) => {
    setChatUser(coder);
    setMessages([
        { text: `Uplink established. I'm ${coder.name}. Current status: Synchronized.`, sender: 'them' }
    ]);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages(prev => [...prev, { text: newMessage, sender: 'me' }]);
    setNewMessage('');
    setTimeout(() => {
        setMessages(prev => [...prev, { text: "Signal received. Deploying response protocol.", sender: 'them' }]);
    }, 1000);
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-[6px] border-campus-primary/10 border-t-campus-primary rounded-full shadow-[0_0_30px_rgba(99,102,241,0.2)]"
        />
    </div>
  );

  if (!user) return <div className="text-white p-8 font-black uppercase tracking-widest text-center">Unauthorized Access. Please authenticate.</div>;

    const rankValue = (user.points === 0 && user.currentStreak === 0) ? 'Unranked' : `#${Math.max(1, 2000 - (user.points || 0) * 2 - (user.currentStreak || 0) * 10)}`;

    const stats = [
    { label: 'Uptime Streak', value: `${user.currentStreak || 0}`, unit: 'Nodes', icon: <Flame className="w-6 h-6 text-rose-500" />, sub: `Peak: ${user.longestStreak || 0}`, color: "rose" },
    { label: 'Network Rank', value: rankValue, unit: '', icon: <Globe className="w-6 h-6 text-sky-500" />, sub: rankValue === 'Unranked' ? 'Execute missions to gain rank' : 'Top 5% Global Node', color: "sky" },
    { label: 'Energy Points', value: (user.points || 0).toLocaleString(), unit: 'XP', icon: <Zap className="w-6 h-6 text-amber-500" />, sub: '+12.4% vs last cycle', color: "amber" },
    { label: 'Active Teams', value: '3', unit: 'Units', icon: <Users className="w-6 h-6 text-campus-primary" />, sub: '2 sync requests pending', color: "indigo" },
  ];

  const utilizationData = [
    { day: 'Mon', problems: 4 }, { day: 'Tue', problems: 6 },
    { day: 'Wed', problems: 3 }, { day: 'Thu', problems: 8 },
    { day: 'Fri', problems: 5 }, { day: 'Sat', problems: 2 },
    { day: 'Sun', problems: 4 },
  ];

  const objectives = [
    { title: 'Neural Interface Optimization', date: 'Oct 20', points: 100, icon: <Cpu className="w-4 h-4 text-campus-secondary" /> },
    { title: 'Quantum Logic Refactor', date: 'Oct 22', points: 150, icon: <Target className="w-4 h-4 text-campus-primary" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-40 px-4 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 relative z-10 pt-10"
      >
        <div className="flex items-center gap-8">
            <div className="relative group">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-[3.5rem] bg-black/40 flex items-center justify-center border border-white/10 overflow-hidden shadow-2xl transition-all duration-700 group-hover:rotate-[15deg] group-hover:scale-110">
                    {user?.avatar ? (
                        <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-campus-primary to-campus-secondary flex items-center justify-center text-white font-black text-4xl">
                             {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                    )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-campus-primary border-[6px] border-campus-bg-darker rounded-full shadow-xl shadow-campus-primary/40 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-3">
                  <span className="px-5 py-1.5 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-campus-primary flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-campus-primary shadow-[0_0_8px_#6366F1]" />
                      Direct Link Active
                  </span>
                  <span className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em] italic">v4.2.0-Alpha</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                Welcome, <span className="gradient-text italic">{user?.name?.split(' ')[0] || "Operator"}</span>
              </h1>
              <p className="text-slate-500 mt-4 font-black uppercase text-[10px] tracking-[0.4em] italic">System Core Status: Optimal. Focus redirected to primary missions.</p>
            </div>
        </div>
        
        <div className="flex gap-4">
            <GlassCard hover={false} className="px-10 py-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-campus-secondary/10 rounded-xl flex items-center justify-center text-campus-secondary border border-campus-secondary/20">
                    <Activity size={20} />
                </div>
                <div>
                    <p className="text-[9px] font-black uppercase text-text-secondary tracking-widest">Network Tier</p>
                    <p className="text-lg font-black text-white uppercase tracking-tight text-glow">Level 24 <span className="text-xs text-text-secondary/50">/ 50</span></p>
                </div>
            </GlassCard>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <GlassCard 
            key={i} 
            className="p-10 group overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                <Activity size={80} className="text-white" />
            </div>
            <div className="flex items-center gap-5 mb-10">
               <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5 shadow-xl group-hover:scale-110 transition-transform duration-500">
                  {stat.icon}
               </div>
            </div>
            <div className="space-y-2">
              <p className="text-text-secondary text-[10px] font-black uppercase tracking-[0.3em]">{stat.label}</p>
              <div className="flex items-baseline gap-3">
                <h4 className="text-5xl font-black text-white tracking-tighter text-glow">{stat.value}</h4>
                <span className="text-xs font-black text-text-secondary/50 uppercase tracking-widest">{stat.unit}</span>
              </div>
              <p className="text-[10px] text-text-secondary/60 font-black tracking-widest uppercase pt-6 border-t border-white/5 mt-6 italic">{stat.sub}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
        <GlassCard 
            hover={false}
            className="lg:col-span-2 p-12 relative overflow-hidden flex flex-col justify-between"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 mb-16">
            <div>
              <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">
                Throughput <span className="gradient-text italic">Analytics</span>
              </h3>
              <p className="text-[10px] text-text-secondary font-black mt-2 uppercase tracking-[0.4em]">Efficiency Utilization Matrix</p>
            </div>
            <div className="glass-panel p-2 rounded-2xl flex gap-2">
                <button className="px-6 py-3 bg-campus-primary rounded-xl text-[9px] font-black uppercase tracking-widest text-white shadow-lg shadow-campus-primary/20">Uptime</button>
                <button className="px-6 py-3 text-[9px] font-black uppercase tracking-widest text-text-secondary hover:text-white transition-colors">Idle</button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={utilizationData}>
                <defs>
                  <linearGradient id="primaryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="day" 
                  stroke="rgba(255,255,255,0.02)" 
                  tick={{fill: 'rgba(255,255,255,0.2)', fontSize: 10, fontWeight: 900}} 
                  dy={15}
                />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.02)', radius: 12}}
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', backdropFilter: 'blur(30px)', padding: '20px' }} 
                  itemStyle={{ color: '#6366F1', fontWeight: 900, fontSize: '14px', textTransform: 'uppercase' }}
                />
                <Bar dataKey="problems" radius={[12, 12, 0, 0]} barSize={50}>
                  {utilizationData.map((entry, index) => (
                    <Cell 
                        key={`cell-${index}`} 
                        fill={index === utilizationData.length - 1 ? '#6366F1' : 'url(#primaryGrad)'} 
                        className="transition-all duration-700 hover:opacity-100 opacity-60"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard 
            hover={false}
            className="p-12 flex flex-col"
        >
          <div className="mb-12">
            <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">
                Active <span className="gradient-text italic">Protocols</span>
            </h3>
            <p className="text-[10px] text-text-secondary font-black mt-2 uppercase tracking-[0.4em]">Strategic Priority Queue</p>
          </div>
          <div className="space-y-6 flex-1">
            {objectives.map((rec, i) => (
              <motion.div 
                key={i} 
                whileHover={{ x: 10, scale: 1.02 }}
                className="group glass-panel p-8 rounded-[2.5rem] cursor-pointer"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 shadow-lg group-hover:scale-110 transition-transform">
                      {rec.icon}
                  </div>
                  <span className="text-[10px] text-campus-secondary bg-campus-secondary/10 px-4 py-1.5 rounded-full font-black tracking-widest uppercase">+{rec.points} XP</span>
                </div>
                <h4 className="text-lg font-black text-white group-hover:text-campus-primary transition-all tracking-tight leading-tight mb-2 uppercase">{rec.title}</h4>
                <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest flex items-center gap-2 italic"><Calendar size={12}/> {rec.date} Deadline</p>
              </motion.div>
            ))}
          </div>
          <PrimaryButton className="w-full mt-10 py-6">
            Synchronize All
          </PrimaryButton>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <GlassCard 
            hover={false}
            className="p-12 flex flex-col justify-between"
        >
           <div className="flex items-center justify-between mb-12">
               <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">Signal <span className="gradient-text">Sync</span></h3>
               <span className="px-5 py-2 bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">2 Pending Requests</span>
           </div>
           <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between glass-panel p-8 rounded-[2.5rem] group">
                 <div className="flex items-center gap-6 mb-6 sm:mb-0">
                    <div className="w-16 h-16 bg-primary-gradient rounded-2xl flex items-center justify-center text-xl font-black text-white shadow-xl shadow-campus-primary/20">JD</div>
                    <div>
                       <p className="text-base font-black text-white tracking-tight uppercase">Protocol <span className="text-campus-primary">Jordan_Delta</span></p>
                       <p className="text-[10px] text-text-secondary font-black uppercase mt-1 tracking-[0.2em] italic">Merge: Project_Phoenix</p>
                    </div>
                 </div>
                 <div className="flex gap-4 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none px-8 py-3 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-campus-primary hover:text-white transition-all shadow-lg active:scale-95 font-bold">Authorize</button>
                    <button className="flex-1 sm:flex-none px-8 py-3 bg-white/5 text-text-secondary text-[9px] font-black uppercase tracking-widest rounded-xl hover:text-rose-500 transition-colors font-bold">Discard</button>
                 </div>
              </div>
           </div>
        </GlassCard>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden group glass-card p-12 flex flex-col justify-center border-campus-primary/20 bg-gradient-to-br from-campus-primary/5 to-transparent rounded-[4rem] min-h-[400px]"
        >
            <div className="absolute top-0 right-0 w-80 h-80 bg-campus-primary/10 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none group-hover:bg-campus-primary/20 transition-all duration-1000" />
            
            <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-5">
                    <span className="px-6 py-2 bg-campus-primary text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-2xl shadow-campus-primary/30 animate-pulse">Critical Vector</span>
                    <span className="text-[11px] text-campus-secondary font-black uppercase tracking-[0.4em] italic">+2.5k XP Overlay</span>
                </div>
                <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter uppercase leading-[0.8] pr-10 italic">Core Upgrade <span className="gradient-text italic">Manifest</span></h3>
                <p className="text-lg text-slate-400 max-w-sm font-medium leading-relaxed italic pr-6 opacity-80 group-hover:opacity-100 transition-opacity">Deploy the <span className="text-white font-black underline decoration-campus-primary underline-offset-8">"Neural_Aesthetic"</span> update to refine the OS visual feedback loop.</p>
                <div className="flex items-center gap-6 pt-6">
                    <button className="px-12 py-6 bg-white text-black rounded-3xl font-black text-[12px] uppercase tracking-[0.4em] hover:bg-campus-primary hover:text-white transition-all shadow-2xl active:scale-95">Initialize Build</button>
                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center group-hover:bg-white/10 transition-all shadow-xl">
                        <ChevronRight className="w-8 h-8 text-white group-hover:translate-x-2 transition-transform duration-500" />
                    </div>
                </div>
            </div>
            <Zap className="absolute -bottom-20 -right-20 w-[400px] h-[400px] text-campus-primary/5 transform rotate-12 group-hover:rotate-6 group-hover:scale-110 transition-all duration-1000" />
        </motion.div>
      </div>

      <AnimatePresence>
        {chatUser && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-3xl"
                    onClick={() => setChatUser(null)}
                />
                <GlassCard 
                    hover={false}
                    className="w-full max-w-xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] p-0 rounded-[3rem]"
                >
                    <div className="p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shadow-xl">
                                <img src={chatUser.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${chatUser.name}`} alt={chatUser.name} className="w-12 h-12 object-cover" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white tracking-tighter uppercase italic">Node_{chatUser.name}</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-campus-primary shadow-[0_0_10px_#6366F1]" />
                                    <span className="text-[10px] font-black text-campus-primary uppercase tracking-[0.2em] italic">Active Synchrony</span>
                                </div>
                            </div>
                        </div>
                        <button onClick={() => setChatUser(null)} className="w-12 h-12 glass-panel hover:bg-white hover:text-black rounded-2xl flex items-center justify-center transition-all"><X size={24} /></button>
                    </div>

                    <div className="h-[450px] overflow-y-auto p-10 space-y-6 no-scrollbar bg-black/40">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-6 rounded-[2rem] text-[13px] font-medium leading-relaxed italic ${
                                    msg.sender === 'me' 
                                    ? 'bg-campus-primary text-white rounded-tr-none shadow-xl shadow-campus-primary/10' 
                                    : 'bg-white/5 text-slate-300 border border-white/5 rounded-tl-none'
                                }`}>
                                    "{msg.text}"
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={sendMessage} className="p-8 border-t border-white/5 flex gap-4 bg-white/[0.02]">
                        <input 
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type an encrypted command..."
                            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white outline-none focus:border-campus-primary/50 transition-all placeholder:text-slate-800"
                        />
                        <button type="submit" className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center hover:bg-campus-primary hover:text-white transition-all shadow-xl active:scale-95"><Send size={24} /></button>
                    </form>
                </GlassCard>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
