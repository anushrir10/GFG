import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BookOpen, Code, Cpu, Globe, Rocket, Star, Trophy, Zap, Terminal, Sparkles, Binary } from 'lucide-react';

const SkillMapPage = () => {
    // Progression nodes
    const milestones = [
        {
            id: 1,
            title: "Programming Core",
            icon: Terminal,
            description: "Variables, control flow, functions, and logic architecture.",
            status: "completed",
            skills: ["C++", "Python", "Rust"],
            x: "50%",
            y: "0%"
        },
        {
            id: 2,
            title: "Data Entities",
            icon: Binary,
            description: "Arrays, Linked Lists, Stacks, Queues.",
            status: "completed",
            skills: ["Complexity", "Memory Allocation"],
            x: "30%",
            y: "15%"
        },
        {
            id: 3,
            title: "Algorithm Elite",
            icon: Zap,
            description: "Searching, Sorting, Dynamic Programming.",
            status: "current",
            skills: ["Greedy Path", "Graph Theory"],
            x: "70%",
            y: "30%"
        },
        {
            id: 4,
            title: "System Integration",
            icon: Globe,
            description: "Full Stack Web or Mobile App Deployment.",
            status: "locked",
            skills: ["Frontend", "Backend", "Uplink Arch"],
            x: "40%",
            y: "45%"
        },
        {
            id: 5,
            title: "High-Scale Arch",
            icon: Cpu,
            description: "Scalability, Load Balancing, Microservices.",
            status: "locked",
            skills: ["Distributed", "Auto-Scale"],
            x: "60%",
            y: "60%"
        },
        {
            id: 6,
            title: "Alpha Deployment",
            icon: Rocket,
            description: "Build a production-ready application.",
            status: "locked",
            skills: ["DevOps", "CI/CD Protocols"],
            x: "50%",
            y: "75%"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto pb-48 relative px-4 md:px-0">
            <div className="flex flex-col items-center text-center mb-24 space-y-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl flex items-center justify-center shadow-xl shadow-campus-primary/20"
                >
                    <Binary className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        Evolution <span className="gradient-text italic">Map</span>
                    </h1>
                    <p className="text-slate-500 max-w-xl mx-auto mt-4 font-black uppercase text-[10px] tracking-[0.4em] italic">
                        Real-time neural progression across technical sectors. Unlock milestones to authorize advanced protocols.
                    </p>
                </motion.div>
            </div>

            {/* The Progression Map */}
            <div className="relative min-h-[1100px] flex flex-col items-center">
                
                {/* Connection Path SVG */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" style={{ filter: 'drop-shadow(0 0 15px rgba(99,102,241,0.2))' }}>
                    <path 
                        d="M 50% 10% C 20% 20%, 80% 30%, 50% 40% S 20% 50%, 50% 60% S 80% 70%, 50% 80%" 
                        fill="transparent" 
                        stroke="rgba(255,255,255,0.03)" 
                        strokeWidth="10" 
                        strokeLinecap="round"
                    />
                    <motion.path 
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 0.45 }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                        d="M 50% 10% C 20% 20%, 80% 30%, 50% 40% S 20% 50%, 50% 60% S 80% 70%, 50% 80%" 
                        fill="transparent" 
                        stroke="url(#gradient-path)" 
                        strokeWidth="10" 
                        strokeLinecap="round"
                    />
                    <defs>
                        <linearGradient id="gradient-path" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="50%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#6366f1" />
                        </linearGradient>
                    </defs>
                </svg>

                {milestones.map((node, index) => (
                    <div 
                        key={node.id}
                        className="relative z-10 w-full mb-32 last:mb-0"
                        style={{ paddingLeft: node.x === '70%' ? '40%' : node.x === '30%' ? '10%' : '25%' }}
                    >
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="flex items-center gap-8 max-w-sm group"
                        >
                            {/* Circle Node */}
                            <motion.div 
                                whileHover={{ scale: 1.15, rotate: 5 }}
                                className={`w-24 h-24 rounded-3xl flex items-center justify-center relative shrink-0 border-2 transition-all duration-700 ${
                                    node.status === 'completed' 
                                    ? 'bg-gradient-to-br from-campus-primary/20 to-campus-secondary/20 border-white/20 shadow-[0_10px_40px_rgba(99,102,241,0.2)]' 
                                    : node.status === 'current'
                                    ? 'bg-black/60 border-campus-primary shadow-[0_0_50px_rgba(99,102,241,0.3)]'
                                    : 'bg-white/5 border-white/5 opacity-50 backdrop-blur-sm'
                                }`}
                            >
                                {node.status === 'current' && (
                                    <motion.div 
                                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute inset-0 bg-campus-primary blur-2xl rounded-full"
                                    />
                                )}
                                
                                <node.icon className={`w-10 h-10 relative z-10 ${
                                    node.status === 'completed' ? 'text-white' : 
                                    node.status === 'current' ? 'text-campus-primary' : 'text-slate-600'
                                } transition-colors duration-500`} />
                                
                                {node.status === 'completed' && (
                                    <div className="absolute -top-2 -right-2 bg-white rounded-full p-2 border-2 border-black shadow-lg">
                                        <Trophy className="w-4 h-4 text-black" />
                                    </div>
                                )}
                            </motion.div>

                            {/* Node Info */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <h3 className={`text-2xl font-black tracking-tighter ${
                                        node.status === 'locked' ? 'text-slate-700' : 'text-white'
                                    } transition-colors duration-500`}>
                                        {node.title}
                                    </h3>
                                    {node.status === 'current' && <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-2 h-2 rounded-full bg-campus-primary shadow-[0_0_10px_rgba(99,102,241,1)]" />}
                                </div>
                                <p className="text-[11px] text-slate-500 leading-relaxed font-medium italic opacity-80 decoration-campus-primary/20 group-hover:opacity-100 transition-opacity">"{node.description}"</p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {node.skills.map(skill => (
                                        <span key={skill} className={`text-[8px] px-3 py-1 rounded-xl font-black uppercase tracking-widest transition-all ${
                                            node.status === 'locked' ? 'bg-white/5 text-slate-800' : 'bg-black/40 text-slate-400 group-hover:text-white group-hover:border-white/10 border border-transparent'
                                        }`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>

            {/* Legend/Summary Overlay */}
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="fixed bottom-10 left-1/2 -translate-x-1/2 glass-card p-10 border-white/10 bg-black/40 backdrop-blur-3xl flex flex-col md:flex-row items-center gap-12 rounded-[3.5rem] z-50 shadow-[0_20px_100px_rgba(0,0,0,0.5)] border-t border-white/10"
            >
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-campus-primary mb-2">Class Rank</span>
                    <span className="text-3xl font-black text-white tracking-tighter uppercase italic">Elite <span className="gradient-text">Specter</span></span>
                </div>
                
                <div className="h-16 w-px bg-white/5 hidden md:block" />
                
                <div className="flex flex-col items-center">
                    <div className="flex justify-between w-full mb-3 px-1">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Integrity</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">45%</span>
                    </div>
                    <div className="w-48 h-3 bg-black/40 rounded-2xl overflow-hidden shadow-inner border border-white/5">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "45%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-campus-primary to-campus-secondary shadow-[0_0_20px_rgba(99,102,241,0.5)]" 
                        />
                    </div>
                    <span className="text-[9px] font-black text-slate-600 mt-2 uppercase tracking-[0.2em]">Sector Stability Nominal</span>
                </div>
                
                <div className="h-16 w-px bg-white/5 hidden md:block" />
                
                <div className="flex flex-col items-center sm:items-end text-center sm:text-right">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-campus-primary mb-2">Neural Credits</span>
                    <span className="text-4xl font-black text-white tracking-tighter leading-none">2,450<span className="text-campus-accent text-sm ml-1 italic">XP</span></span>
                </div>
            </motion.div>
            
            {/* Background elements */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-campus-primary/5 rounded-full blur-[150px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-campus-secondary/5 rounded-full blur-[150px] pointer-events-none" />
        </div>
    );
};

export default SkillMapPage;
