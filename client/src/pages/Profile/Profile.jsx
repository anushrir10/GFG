import { Github, CheckCircle, Flame, Award, Zap, Shield, Star, ArrowRight, Activity, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import ActivityHeatmap from '../../components/Common/ActivityHeatmap';
import Badge from '../../components/Common/Badge';
import { useAuth } from '../../context/AuthContext';
import GlassCard from '../../components/UI/GlassCard';
import PrimaryButton from '../../components/UI/PrimaryButton';

const StatCard = ({ icon: Icon, value, label, color, delay }) => (
    <GlassCard
        className="p-10 text-center relative overflow-hidden"
    >
        <div className="absolute inset-0 bg-gradient-to-br from-campus-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <div className={`w-16 h-16 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border shadow-2xl relative z-10 ${color}`}>
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-3 italic relative z-10 uppercase">{value}</h3>
        <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic relative z-10">{label}</p>
    </GlassCard>
);

const ProfilePage = () => {
    const { user: authUser, loading } = useAuth();
    
    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-campus-primary/30 blur-3xl rounded-full" />
                    <Cpu className="w-16 h-16 text-campus-primary relative z-10 animate-pulse" />
                </div>
                <p className="text-slate-500 font-black tracking-[0.5em] uppercase text-[10px] italic">Accessing Profile Matrix...</p>
            </div>
        </div>
    );

    if (!authUser) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="glass-card p-16 text-center rounded-[4rem] max-w-md border-white/5 bg-black/40">
                <Shield className="w-20 h-20 text-slate-700 mx-auto mb-8" />
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic mb-4">Access Restricted</h3>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] italic">Login required to access profile matrix.</p>
            </div>
        </div>
    );

    const user = {
        name: authUser?.name || "Member",
        bio: authUser?.bio || "GfG Campus Student",
        skills: authUser?.skills && authUser.skills.length > 0 ? authUser.skills : ["React", "Data Structures"],
        problemsSolved: authUser?.points ? Math.floor(authUser.points / 10) : (authUser?.problemsSolved || 0),
        codingStreak: authUser?.codingStreak || 0,
        longestStreak: authUser?.longestStreak || 0,
        points: authUser?.points || 0,
        github: authUser?.github || "#",
        badges: authUser?.badges && authUser.badges.length > 0 ? authUser.badges : [
          { title: "Campus Pioneer", icon: "shield", color: "green", desc: "One of the first members of GfG Campus Hub" }
        ],
        activityLog: authUser?.activityLog && authUser.activityLog.length > 0 ? authUser.activityLog : [
          { date: new Date().toISOString(), type: 'login' }
        ]
    };

    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('') : "U";

    return (
        <div className="max-w-7xl mx-auto space-y-16 pb-40 px-6">
            {/* Header / Identity Card */}
            <GlassCard
                hover={false}
                className="p-12 md:p-20 flex flex-col md:flex-row items-center md:items-start gap-12 rounded-[4.5rem] relative overflow-hidden group"
            >
                {/* Glow overlay */}
                <div className="absolute top-0 left-0 w-[40%] h-full bg-gradient-to-r from-campus-primary/10 to-transparent pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 opacity-[0.02] pointer-events-none">
                    <Star size={500} className="text-white" />
                </div>

                {/* Avatar */}
                <div className="relative shrink-0 z-10">
                    <div className="w-36 h-36 md:w-44 md:h-44 rounded-[3rem] overflow-hidden ring-4 ring-campus-primary/30 border border-white/20 shadow-[0_0_60px_rgba(99,102,241,0.2)]">
                        <img 
                            src={authUser?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${authUser?.name || 'default'}`} 
                            alt="Avatar" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center border-4 border-black shadow-2xl">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                </div>

                {/* Identity */}
                <div className="flex-1 text-center md:text-left relative z-10 space-y-6">
                    <div>
                        <span className="px-6 py-1.5 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.4em] text-campus-primary italic inline-block mb-4">
                            Authenticated Node
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">{user.name}</h1>
                    </div>
                    <p className="text-text-secondary max-w-xl text-lg italic font-medium leading-relaxed">"{user.bio}"</p>
                    
                    <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                        {user.github && user.github !== "#" ? (
                            <PrimaryButton 
                                onClick={() => window.open(user.github, "_blank")}
                                className="inline-flex items-center gap-4 px-8 py-4 text-white font-black text-[11px] uppercase tracking-[0.4em] italic group/gh"
                            >
                                <Github className="w-5 h-5" />
                                GitHub Profile
                                <ArrowRight className="w-5 h-5 group-hover/gh:translate-x-2 transition-transform" />
                            </PrimaryButton>
                        ) : (
                            <button 
                                onClick={() => {
                                    const url = prompt("Enter your GitHub Profile URL:");
                                    if(url) alert("GitHub profile linked! (Demo only)");
                                }}
                                className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 border border-white/10 rounded-[2rem] text-text-secondary text-[11px] font-black uppercase tracking-[0.4em] hover:bg-white/10 hover:text-white transition-all italic font-bold"
                            >
                                <Github className="w-5 h-5" />
                                Link GitHub Profile
                            </button>
                        )}

                        <div className="flex items-center gap-3 px-8 py-4 bg-campus-primary/10 border border-campus-primary/20 rounded-[2rem]">
                            <Zap className="w-5 h-5 text-campus-primary" />
                            <span className="text-campus-primary font-black text-[11px] uppercase tracking-[0.4em] italic">{user.points} XP</span>
                        </div>
                    </div>
                </div>
            </GlassCard>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <StatCard
                    icon={CheckCircle}
                    value={user.problemsSolved}
                    label="Missions Solved"
                    color="bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    delay={0.1}
                />
                <StatCard
                    icon={Flame}
                    value={`${user.codingStreak} / ${user.longestStreak}`}
                    label="Streak (Current / Max)"
                    color="bg-rose-500/10 text-rose-400 border-rose-500/20"
                    delay={0.2}
                />
                <StatCard
                    icon={Award}
                    value={user.points}
                    label="Neural XP Earned"
                    color="bg-amber-500/10 text-amber-400 border-amber-500/20"
                    delay={0.3}
                />
            </div>

            {/* Activity Heatmap */}
            <GlassCard
                hover={false}
                className="p-12 md:p-16 rounded-[4rem]"
            >
                <div className="flex items-center gap-6 mb-12">
                    <div className="w-14 h-14 bg-campus-primary/20 rounded-2xl flex items-center justify-center text-campus-primary border border-campus-primary/30">
                        <Activity className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Activity Matrix</h2>
                        <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic mt-1">Neural pulse over the last 365 cycles</p>
                    </div>
                </div>
                <ActivityHeatmap activities={user.activityLog} />
            </GlassCard>

            {/* Skills & Badges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Skills */}
                <GlassCard
                    className="p-12 md:p-16 rounded-[4rem]"
                >
                    <div className="flex items-center gap-6 mb-12">
                        <div className="w-14 h-14 bg-campus-secondary/10 rounded-2xl flex items-center justify-center text-campus-secondary border border-campus-secondary/20">
                            <Cpu className="w-7 h-7" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">Skill Modules</h3>
                            <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic mt-1">Active protocol integrations</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        {user.skills.map((skill, i) => (
                            <motion.span 
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + i * 0.05 }}
                                className="px-6 py-3 bg-black/60 border border-campus-primary/20 text-campus-primary rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-campus-primary/10 hover:border-campus-primary/40 transition-all duration-500 italic cursor-default shadow-2xl"
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </GlassCard>

                {/* Badges */}
                <GlassCard
                    className="p-12 md:p-16 rounded-[4rem]"
                >
                    <div className="flex items-center gap-6 mb-12">
                        <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-400 border border-amber-500/20">
                            <Award className="w-7 h-7" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">Achievements</h3>
                            <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] italic mt-1">Unlocked protocol badges</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-5">
                        {user.badges.map((badge, i) => (
                            <motion.div
                                key={badge.title}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.08 }}
                            >
                                <Badge 
                                    title={badge.title} 
                                    iconType={badge.icon} 
                                    color={badge.color} 
                                    description={badge.desc}
                                />
                            </motion.div>
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Background elements */}
            <div className="fixed top-1/4 -right-40 w-[600px] h-[600px] bg-campus-primary/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="fixed bottom-1/4 -left-40 w-[600px] h-[600px] bg-campus-secondary/5 rounded-full blur-[150px] pointer-events-none" />
        </div>
    );
};

export default ProfilePage;
