import { Award, Trophy, Zap, ChevronUp, Flame, Star, MessageSquare, UserPlus, X, Send, Activity, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';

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
            { text: `System Breach: Connection established with ${student.name}. Requesting collaboration...`, sender: 'them' }
        ]);
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages(prev => [...prev, { text: newMessage, sender: 'me' }]);
        setNewMessage('');
        setTimeout(() => {
            setMessages(prev => [...prev, { text: "Protocol accepted. Let's build the future.", sender: 'them' }]);
        }, 1000);
    };
    
    const studentsData = {
        'All Time': [
            { id: 1, name: "austin_os", points: 15420, problemsSolved: 1240, streak: 45, badges: ["Kernel Master", "Top 0.1%"], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=austin_gfg" },
            { id: 2, name: "abina_dev", points: 14280, problemsSolved: 1105, streak: 32, badges: ["System Architect"], gender: "female", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=abina_codez" },
            { id: 3, name: "aswin_io", points: 12050, problemsSolved: 954, streak: 18, badges: ["Logic Wizard"], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=aswin_builds" },
            { id: 4, name: "achu_vms", points: 9200, problemsSolved: 802, streak: 12, badges: ["The Elite"], gender: "female", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=achu_logic" },
            { id: 5, name: "darshan_root", points: 8500, problemsSolved: 751, streak: 5, badges: ["Fast Learner"], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=darshan_dev" },
        ],
        'Monthly': [
            { id: 1, name: "austin_os", points: 2450, problemsSolved: 120, streak: 45, badges: ["Month MVP"], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=austin_gfg" },
            { id: 2, name: "abina_dev", points: 2100, problemsSolved: 105, streak: 32, badges: ["Consistent"], gender: "female", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=abina_codez" },
            { id: 3, name: "aswin_io", points: 1950, problemsSolved: 88, streak: 18, badges: ["Rising Star"], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=aswin_builds" },
            { id: 4, name: "achu_vms", points: 1800, problemsSolved: 80, streak: 12, badges: [], gender: "female", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=achu_logic" },
            { id: 5, name: "darshan_root", points: 1650, problemsSolved: 75, streak: 5, badges: [], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=darshan_dev" },
        ],
        'Weekly': [
            { id: 1, name: "austin_os", points: 850, problemsSolved: 35, streak: 45, badges: ["Week Champ"], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=austin_gfg" },
            { id: 2, name: "abina_dev", points: 720, problemsSolved: 30, streak: 32, badges: ["Speedster"], gender: "female", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=abina_codez" },
            { id: 3, name: "aswin_io", points: 650, problemsSolved: 28, streak: 18, badges: [], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=aswin_builds" },
            { id: 4, name: "achu_vms", points: 600, problemsSolved: 25, streak: 12, badges: [], gender: "female", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=achu_logic" },
            { id: 5, name: "darshan_root", points: 550, problemsSolved: 22, streak: 5, badges: [], gender: "male", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=darshan_dev" },
        ]
    };

    const students = studentsData[filter];

    const getRankStyles = (index) => {
        if (index === 0) return { 
            card: "border-campus-primary/40 bg-gradient-to-r from-campus-primary/10 to-transparent shadow-[0_0_60px_rgba(99,102,241,0.08)] ring-1 ring-campus-primary/10", 
            badge: "bg-campus-primary/20 text-campus-primary border border-campus-primary/30 shadow-[0_0_20px_rgba(99,102,241,0.3)]",
            icon: <Trophy className="w-7 h-7 text-campus-primary drop-shadow-lg" />,
            rankText: "text-campus-primary"
        };
        if (index === 1) return { 
            card: "border-campus-secondary/30 bg-gradient-to-r from-campus-secondary/5 to-transparent", 
            badge: "bg-campus-secondary/20 text-campus-secondary border border-campus-secondary/20",
            icon: <Award className="w-7 h-7 text-campus-secondary" />,
            rankText: "text-campus-secondary"
        };
        if (index === 2) return { 
            card: "border-amber-500/20 bg-gradient-to-r from-amber-500/5 to-transparent", 
            badge: "bg-amber-500/20 text-amber-400 border border-amber-500/20",
            icon: <Award className="w-7 h-7 text-amber-400" />,
            rankText: "text-amber-400"
        };
        return { 
            card: "border-white/5 bg-black/40", 
            badge: "bg-white/5 text-slate-500 border border-white/5",
            icon: null,
            rankText: "text-slate-600"
        };
    };

    return (
        <div className="max-w-7xl mx-auto pb-40 px-6">
            {/* Header */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-24 flex flex-col xl:flex-row xl:items-end justify-between gap-12"
            >
                <div className="space-y-6">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.3)] border border-white/20">
                            <Trophy className="w-10 h-10 text-white" />
                        </div>
                        <div className="space-y-2">
                            <span className="px-6 py-1.5 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.4em] text-campus-primary italic inline-block">System Hierarchy</span>
                            <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase italic leading-[0.8]">
                                The <span className="gradient-text">Apex</span>
                            </h1>
                        </div>
                    </div>
                    <p className="text-slate-500 max-w-xl font-black italic uppercase text-[10px] tracking-[0.5em] leading-relaxed pt-2">Ascend to the peak of the system hierarchy. Compete for dominance in the global CampusOS network.</p>
                </div>
                
                <div className="flex flex-wrap gap-3 p-3 bg-black/40 border border-white/5 backdrop-blur-3xl rounded-[3rem] shadow-2xl ring-1 ring-white/5 w-fit">
                    {['Weekly', 'Monthly', 'All Time'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-10 py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.4em] transition-all duration-500 italic ${
                                filter === f 
                                ? 'bg-white text-black shadow-2xl scale-105' 
                                : 'text-slate-500 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Table Header */}
            <div className="hidden xl:grid grid-cols-12 px-14 py-6 text-slate-600 text-[9px] font-black uppercase tracking-[0.4em] bg-black/20 rounded-[2.5rem] border border-white/5 mb-8 italic">
                <div className="col-span-1">Rank</div>
                <div className="col-span-5">Identity Node</div>
                <div className="col-span-2 text-center">Missions</div>
                <div className="col-span-2 text-center">Uptime</div>
                <div className="col-span-2 text-right">XP Points</div>
            </div>

            {/* Rows */}
            <div className="space-y-6">
                {students.map((student, index) => {
                    const styles = getRankStyles(index);
                    return (
                        <GlassCard 
                            key={`${filter}-${student.id}`}
                            className={`group relative grid grid-cols-1 xl:grid-cols-12 items-center p-10 xl:px-14 ${styles.card} transition-all duration-700 rounded-[4rem] shadow-2xl overflow-hidden`}
                        >
                            {/* Premium glow for top 1 */}
                            {index === 0 && (
                                <div className="absolute inset-0 bg-gradient-to-r from-campus-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            )}

                            {/* Rank Badge */}
                            <div className="col-span-1 flex items-center justify-center xl:justify-start mb-8 xl:mb-0 relative z-10">
                                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center font-black text-2xl overflow-hidden ${styles.badge} shadow-2xl`}>
                                    {styles.icon || <span className={`text-xl font-black italic ${styles.rankText}`}>{index + 1}</span>}
                                </div>
                            </div>

                            {/* Identity */}
                            <div className="col-span-5 flex items-center gap-8 mb-8 xl:mb-0 relative z-10">
                                <div className="relative shrink-0">
                                    <div className="w-20 h-20 rounded-[1.5rem] p-1 bg-gradient-to-br from-white/10 to-white/0 border border-white/10 group-hover:border-campus-primary/50 transition-colors shadow-2xl overflow-hidden">
                                        <img 
                                            src={student.avatar} 
                                            alt={student.name}
                                            className="w-full h-full object-cover rounded-[1.2rem]"
                                        />
                                    </div>
                                    {index < 3 && (
                                        <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-black border-4 border-black p-0.5">
                                            <div className="w-full h-full rounded-full bg-campus-primary animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.9)]" />
                                        </div>
                                    )}
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="text-3xl md:text-4xl font-black text-white group-hover:text-campus-primary transition-colors truncate tracking-tighter italic uppercase">@{student.name}</h3>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {student.badges.map(badge => (
                                            <span key={badge} className="text-[9px] px-4 py-1.5 bg-black/40 text-slate-400 rounded-xl font-black uppercase tracking-[0.3em] border border-white/5 group-hover:border-campus-primary/20 group-hover:text-campus-primary transition-all italic shadow-inner">
                                                <Sparkles size={10} className="inline mr-2 -mt-0.5" />{badge}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Stats - Missions */}
                            <div className="col-span-2 flex flex-col items-center justify-center py-6 xl:py-0 border-t xl:border-t-0 border-white/5 relative z-10">
                                <span className="xl:hidden text-[9px] text-slate-600 font-black uppercase mb-3 tracking-[0.3em] italic">Missions</span>
                                <span className="text-3xl font-black text-white tabular-nums tracking-tighter">{student.problemsSolved}</span>
                                <span className="text-[9px] text-slate-600 font-black uppercase tracking-[0.3em] mt-1 italic hidden xl:block">solved</span>
                            </div>

                            {/* Stats - Streak */}
                            <div className="col-span-2 flex flex-col items-center justify-center py-6 xl:py-0 border-t xl:border-t-0 border-white/5 relative z-10">
                                <span className="xl:hidden text-[9px] text-slate-600 font-black uppercase mb-3 tracking-[0.3em] italic">Uptime</span>
                                <div className="flex items-center gap-3 text-rose-400">
                                    <Flame className="w-6 h-6" />
                                    <span className="text-3xl font-black tabular-nums tracking-tighter">{student.streak}<span className="text-[14px] font-black ml-1 text-slate-600">d</span></span>
                                </div>
                            </div>

                            {/* Stats - Points & Actions */}
                            <div className="col-span-2 flex flex-col items-end justify-center py-6 xl:py-0 border-t xl:border-t-0 border-white/5 relative z-10">
                                <span className="xl:hidden text-[9px] text-slate-600 font-black uppercase mb-3 tracking-[0.3em] italic">XP Points</span>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-3xl font-black gradient-text tabular-nums tracking-tight">{student.points.toLocaleString()}</span>
                                    <ChevronUp className="w-6 h-6 text-campus-secondary animate-bounce" />
                                </div>
                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => handleFollow(student.name)}
                                        disabled={!!followedUsers[student.name]}
                                        className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-500 shadow-2xl active:scale-90 ${
                                            followedUsers[student.name] === 'sent' 
                                            ? 'bg-campus-primary/20 text-campus-primary border border-campus-primary/30 shadow-campus-primary/20' 
                                            : 'bg-white/5 text-slate-500 border border-white/5 hover:text-white hover:bg-campus-primary/20 hover:border-campus-primary/30'
                                        }`}
                                    >
                                        {followedUsers[student.name] === 'sending' ? (
                                            <Activity className="w-5 h-5 animate-pulse" />
                                        ) : (
                                            <UserPlus className="w-5 h-5" />
                                        )}
                                    </button>
                                    <button 
                                        onClick={() => openChat(student)}
                                        className="w-12 h-12 flex items-center justify-center bg-white/5 text-slate-500 border border-white/5 rounded-2xl hover:text-white hover:bg-white/10 hover:border-white/10 transition-all duration-300 shadow-2xl active:scale-90"
                                    >
                                        <MessageSquare size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Decorative rank number */}
                            <div className={`absolute -bottom-20 -right-12 text-[15rem] font-black opacity-[0.015] group-hover:opacity-[0.04] transition-opacity pointer-events-none italic ${styles.rankText}`}>
                                {index + 1}
                            </div>
                        </GlassCard>
                    );
                })}
            </div>
            
            {/* Footer Metrics */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-20 flex flex-wrap justify-center gap-12 px-12 py-10 glass-panel bg-black/40 rounded-[4rem] shadow-2xl"
            >
                <div className="flex items-center gap-4 group cursor-default">
                    <div className="w-3 h-3 rounded-full bg-campus-primary shadow-[0_0_15px_rgba(99,102,241,0.9)] group-hover:scale-150 transition-transform" />
                    <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic group-hover:text-white transition-colors">Active Nodes Online</span>
                </div>
                <div className="flex items-center gap-4 group cursor-default">
                    <Flame className="w-5 h-5 text-rose-400 group-hover:rotate-12 transition-transform" />
                    <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic group-hover:text-white transition-colors">Streak Synchronization</span>
                </div>
                <div className="flex items-center gap-4 group cursor-default">
                    <Star className="w-5 h-5 text-amber-400 group-hover:scale-125 transition-transform" />
                    <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic group-hover:text-white transition-colors">System Achievement Badges</span>
                </div>
                <div className="flex items-center gap-4 group cursor-default">
                    <Zap className="w-5 h-5 text-campus-secondary group-hover:scale-125 transition-transform animate-pulse" />
                    <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic group-hover:text-white transition-colors">Neural XP Protocol</span>
                </div>
            </motion.div>

            {/* Terminal Chat Interface */}
            <AnimatePresence>
                {chatUser && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-[40px]">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 50 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="w-full max-w-xl glass-card border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.9)] rounded-[4rem] overflow-hidden"
                        >
                            <div className="p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.03] relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-campus-primary/15 to-transparent blur-[5rem]" />
                                <div className="flex items-center gap-6 relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 p-1 overflow-hidden">
                                        <img 
                                            src={chatUser.avatar} 
                                            alt={chatUser.name}
                                            className="w-full h-full object-cover rounded-xl"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white tracking-tighter italic uppercase">@{chatUser.name}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <div className="w-2.5 h-2.5 rounded-full bg-campus-primary shadow-[0_0_10px_rgba(99,102,241,0.9)] animate-pulse" />
                                            <span className="text-[9px] font-black text-campus-primary uppercase tracking-[0.4em] italic">Link Active</span>
                                        </div>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setChatUser(null)}
                                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 transition-all duration-300 relative z-10 group active:scale-90"
                                >
                                    <X size={24} className="group-hover:rotate-90 transition-transform duration-500" />
                                </button>
                            </div>

                            <div className="h-80 overflow-y-auto p-10 space-y-6 bg-black/30 text-left custom-scrollbar">
                                {messages.map((msg, idx) => (
                                    <div key={idx} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[85%] p-6 rounded-[2.5rem] text-sm font-medium leading-relaxed shadow-2xl italic ${
                                            msg.sender === 'me' 
                                            ? 'bg-gradient-to-br from-campus-primary to-campus-secondary text-white rounded-tr-none' 
                                            : 'bg-white/5 text-slate-300 border border-white/5 rounded-tl-none backdrop-blur-xl'
                                        }`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={sendMessage} className="p-10 border-t border-white/5 flex gap-5 bg-white/[0.02]">
                                <input 
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Execute text command..."
                                    className="flex-1 bg-black/60 border border-white/5 rounded-[2rem] px-8 py-5 text-sm text-white outline-none focus:border-campus-primary/30 transition-all placeholder:text-slate-700 font-medium italic shadow-inner"
                                />
                                <button 
                                    type="submit"
                                    className="w-16 h-16 bg-gradient-to-r from-campus-primary to-campus-secondary text-white rounded-[1.5rem] flex items-center justify-center hover:scale-110 transition-all active:scale-90 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
                                >
                                    <Send size={24} />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Background elements */}
            <div className="fixed top-0 right-1/3 w-[600px] h-[600px] bg-campus-primary/5 rounded-full blur-[180px] pointer-events-none" />
            <div className="fixed bottom-0 left-1/3 w-[600px] h-[600px] bg-campus-secondary/5 rounded-full blur-[180px] pointer-events-none" />
        </div>
    );
};

export default LeaderboardPage;
