import React, { useState } from 'react';
import { Award, Trophy, Zap, ChevronUp, Flame, Star, Filter, MessageSquare, UserPlus, X, Send, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LeaderboardPage = () => {
    const [filter, setFilter] = useState('All Time');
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

    const openChat = (student) => {
        setChatUser(student);
        setMessages([
            { text: `Hi! I'm ${student.name}. Let's collaborate!`, sender: 'them' }
        ]);
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages(prev => [...prev, { text: newMessage, sender: 'me' }]);
        setNewMessage('');
        setTimeout(() => {
            setMessages(prev => [...prev, { text: "Sounds like a plan! I'm in.", sender: 'them' }]);
        }, 1000);
    };
    
    // Mock Leaderboard with more realistic data and badges
    const studentsData = {
        'All Time': [
            { id: 1, name: "austin_gfg", points: 15420, problemsSolved: 1240, streak: 45, badges: ["Master", "Top 1%"], gender: "male" },
            { id: 2, name: "abina_codez", points: 14280, problemsSolved: 1105, streak: 32, badges: ["Problem Solver"], gender: "female" },
            { id: 3, name: "aswin_builds", points: 12050, problemsSolved: 954, streak: 18, badges: ["Streak King"], gender: "male" },
            { id: 4, name: "achu_logic", points: 9200, problemsSolved: 802, streak: 12, badges: ["Elite"], gender: "female" },
            { id: 5, name: "darshan_dev", points: 8500, problemsSolved: 751, streak: 5, badges: ["Fastest Learner"], gender: "male" },
        ],
        'Monthly': [
            { id: 1, name: "austin_gfg", points: 2450, problemsSolved: 120, streak: 45, badges: ["Month MVP"], gender: "male" },
            { id: 2, name: "abina_codez", points: 2100, problemsSolved: 105, streak: 32, badges: ["Consistent"], gender: "female" },
            { id: 3, name: "aswin_builds", points: 1950, problemsSolved: 88, streak: 18, badges: ["Rising Star"], gender: "male" },
            { id: 4, name: "achu_logic", points: 1800, problemsSolved: 80, streak: 12, badges: [], gender: "female" },
            { id: 5, name: "darshan_dev", points: 1650, problemsSolved: 75, streak: 5, badges: [], gender: "male" },
        ],
        'Weekly': [
            { id: 1, name: "austin_gfg", points: 850, problemsSolved: 35, streak: 45, badges: ["Week Champ"], gender: "male" },
            { id: 2, name: "abina_codez", points: 720, problemsSolved: 30, streak: 32, badges: ["Fast Solver"], gender: "female" },
            { id: 3, name: "aswin_builds", points: 650, problemsSolved: 28, streak: 18, badges: [], gender: "male" },
            { id: 4, name: "achu_logic", points: 600, problemsSolved: 25, streak: 12, badges: [], gender: "female" },
            { id: 5, name: "darshan_dev", points: 550, problemsSolved: 22, streak: 5, badges: [], gender: "male" },
        ]
    };

    const students = studentsData[filter];

    const getRankStyles = (index) => {
        if (index === 0) return { 
            card: "border-gfg-primary/40 bg-gfg-primary/5 shadow-gfg-primary/5", 
            badge: "bg-gfg-primary/20 text-gfg-primary",
            icon: <Trophy className="w-6 h-6 text-gfg-primary" />,
            rankText: "text-gfg-primary"
        };
        if (index === 1) return { 
            card: "border-zinc-400/20 bg-zinc-400/5", 
            badge: "bg-zinc-400/10 text-zinc-400",
            icon: <Award className="w-6 h-6 text-zinc-400" />,
            rankText: "text-zinc-400"
        };
        if (index === 2) return { 
            card: "border-amber-700/20 bg-amber-700/5", 
            badge: "bg-amber-700/10 text-amber-600",
            icon: <Award className="w-6 h-6 text-amber-600" />,
            rankText: "text-amber-600"
        };
        return { 
            card: "border-white/5", 
            badge: "bg-white/5 text-gfg-text-muted",
            icon: null,
            rankText: "text-gfg-text-muted"
        };
    };

    return (
        <div className="max-w-5xl mx-auto pb-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
            >
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                            <Trophy className="w-6 h-6 text-amber-500" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tight">
                                Campus <span className="gradient-green">Leaderboard</span>
                            </h1>
                            <p className="text-gfg-text-muted mt-1 font-medium italic">Witness the elite of student developers.</p>
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-wrap gap-3 p-1.5 bg-white/5 border border-white/5 rounded-2xl">
                    {['Weekly', 'Monthly', 'All Time'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                                filter === f 
                                ? 'bg-gfg-primary text-white shadow-lg shadow-gfg-primary/20' 
                                : 'text-zinc-500 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </motion.div>

            <div className="grid gap-4">
                {/* Custom Table Header */}
                <div className="hidden md:grid grid-cols-12 px-10 py-4 text-gfg-text-muted text-[10px] font-black uppercase tracking-[0.2em]">
                    <div className="col-span-1">Rank</div>
                    <div className="col-span-5">Elite Member</div>
                    <div className="col-span-2 text-center">Problems</div>
                    <div className="col-span-2 text-center">Streak</div>
                    <div className="col-span-2 text-right">XP Points</div>
                </div>

                {students.map((student, index) => {
                    const styles = getRankStyles(index);
                    return (
                        <motion.div 
                            key={`${filter}-${student.id}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.01, x: 5 }}
                            className={`group relative grid grid-cols-1 md:grid-cols-12 items-center p-6 md:px-10 glass-card glass-card-hover ${styles.card}`}
                        >
                            {/* Rank Info */}
                            <div className="col-span-1 flex items-center justify-center md:justify-start mb-4 md:mb-0">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${styles.badge}`}>
                                    {styles.icon || index + 1}
                                </div>
                            </div>

                            {/* Student Profile */}
                            <div className="col-span-5 flex items-center gap-4 mb-4 md:mb-0">
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gfg-dark-border to-zinc-800 flex items-center justify-center text-white font-bold text-lg border border-white/5 shadow-lg overflow-hidden group-hover:border-gfg-primary/30 transition-colors">
                                        <img 
                                            src={student.avatar || `https://api.dicebear.com/7.x/lorelei/svg?seed=${student.name}&flip=${student.gender === 'female'}`} 
                                            alt={student.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    {index < 3 && (
                                        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gfg-dark border-2 border-gfg-dark">
                                            <div className="w-full h-full rounded-full bg-gfg-primary animate-pulse" />
                                        </div>
                                    )}
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="text-lg font-black text-white group-hover:text-gfg-primary transition-colors truncate">@{student.name}</h3>
                                    <div className="flex flex-wrap gap-1.5 mt-1">
                                        {student.badges.map(badge => (
                                            <span key={badge} className="text-[8px] px-1.5 py-0.5 bg-gfg-primary/10 text-gfg-primary rounded font-black uppercase tracking-tighter">
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Stats - Problems */}
                            <div className="col-span-2 flex flex-col items-center justify-center py-2 md:py-0 border-t md:border-t-0 border-white/5">
                                <span className="md:hidden text-[10px] text-gfg-text-muted font-black uppercase mb-1">Problems</span>
                                <span className="text-xl font-black text-white">{student.problemsSolved}</span>
                            </div>

                            {/* Stats - Streak */}
                            <div className="col-span-2 flex flex-col items-center justify-center py-2 md:py-0 border-t md:border-t-0 border-white/5">
                                <span className="md:hidden text-[10px] text-gfg-text-muted font-black uppercase mb-1">Streak</span>
                                <div className="flex items-center gap-2 text-rose-500">
                                    <Flame className="w-4 h-4 fill-rose-500/20" />
                                    <span className="text-xl font-black">{student.streak}</span>
                                </div>
                            </div>

                            {/* Stats - Points */}
                            <div className="col-span-2 flex flex-col items-end justify-center py-2 md:py-0 border-t md:border-t-0 border-white/5">
                                <span className="md:hidden text-[10px] text-gfg-text-muted font-black uppercase mb-1">XP Points</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-black gradient-green">{student.points}</span>
                                    <ChevronUp className="w-4 h-4 text-gfg-primary animate-bounce pr-2" />
                                </div>
                                <div className="flex gap-2 mt-2">
                                    <button 
                                        onClick={() => handleFollow(student.name)}
                                        disabled={followedUsers[student.name]}
                                        className={`p-2 rounded-lg transition-all ${
                                            followedUsers[student.name] === 'sent' 
                                            ? 'bg-gfg-primary/20 text-gfg-primary' 
                                            : 'bg-white/5 text-zinc-500 hover:text-white hover:bg-gfg-primary/20'
                                        }`}
                                        title={followedUsers[student.name] === 'sent' ? "Request Sent" : "Follow"}
                                    >
                                        {followedUsers[student.name] === 'sending' ? (
                                            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Activity size={14} /></motion.div>
                                        ) : followedUsers[student.name] === 'sent' ? (
                                            <UserPlus size={14} className="text-gfg-primary" />
                                        ) : (
                                            <UserPlus size={14} />
                                        )}
                                    </button>
                                    <button 
                                        onClick={() => openChat(student)}
                                        className="p-2 bg-white/5 text-zinc-500 rounded-lg hover:text-white hover:bg-white/10 transition-all"
                                        title="Message"
                                    >
                                        <MessageSquare size={14} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
            
            {/* Legend section */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12 flex flex-wrap justify-center gap-8 px-6 py-4 glass-card border-white/5 bg-white/[0.02]"
            >
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gfg-primary shadow-[0_0_8px_rgba(0,166,81,0.8)]" />
                    <span className="text-[10px] font-black text-gfg-text-muted uppercase tracking-widest">Active Now</span>
                </div>
                <div className="flex items-center gap-3">
                    <Flame className="w-4 h-4 text-rose-500" />
                    <span className="text-[10px] font-black text-gfg-text-muted uppercase tracking-widest">Daily Streak</span>
                </div>
                <div className="flex items-center gap-3">
                    <Star className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-black text-gfg-text-muted uppercase tracking-widest">Elite Badges</span>
                </div>
            </motion.div>

            {/* Chat Modal */}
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
                                            src={`https://api.dicebear.com/7.x/lorelei/svg?seed=${chatUser.name}&flip=${chatUser.gender === 'female'}`} 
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
                            <div className="h-80 overflow-y-auto p-6 space-y-4 bg-black/20 text-left">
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

export default LeaderboardPage;
