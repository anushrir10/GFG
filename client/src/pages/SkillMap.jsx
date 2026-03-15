import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BookOpen, Code, Cpu, Globe, Rocket, Star, Trophy, Zap, Terminal } from 'lucide-react';

const SkillMapPage = () => {
    // Progression nodes
    const milestones = [
        {
            id: 1,
            title: "Programming Fundamentals",
            icon: Terminal,
            description: "Variables, loops, functions, and logic building.",
            status: "completed",
            skills: ["C++", "Python", "Java"],
            x: "50%",
            y: "0%"
        },
        {
            id: 2,
            title: "Data Structures",
            icon: Code,
            description: "Arrays, Linked Lists, Stacks, Queues.",
            status: "completed",
            skills: ["Complexity Analysis", "Memory Management"],
            x: "30%",
            y: "15%"
        },
        {
            id: 3,
            title: "Algorithms Elite",
            icon: Zap,
            description: "Searching, Sorting, Dynamic Programming.",
            status: "current",
            skills: ["Greedy Algorithms", "Graphs"],
            x: "70%",
            y: "30%"
        },
        {
            id: 4,
            title: "Development Track",
            icon: Globe,
            description: "Full Stack Web or Mobile App Dev.",
            status: "locked",
            skills: ["Frontend", "Backend", "API Arch"],
            x: "40%",
            y: "45%"
        },
        {
            id: 5,
            title: "System Design",
            icon: Cpu,
            description: "Scalability, Load Balancing, Microservices.",
            status: "locked",
            skills: ["Distributed Systems", "Scaling"],
            x: "60%",
            y: "60%"
        },
        {
            id: 6,
            title: "Capstone Project",
            icon: Rocket,
            description: "Build a production-ready application.",
            status: "locked",
            skills: ["Deployment", "CI/CD"],
            x: "50%",
            y: "75%"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto pb-32 relative">
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl md:text-5xl font-black text-white">
                    Skill <span className="gradient-green">Roadmap</span>
                </h1>
                <p className="text-gfg-text-muted max-w-xl mx-auto italic">
                    Your personalized journey to becoming a Master Software Engineer. Complete milestones to unlock new paths.
                </p>
            </div>

            {/* The Progression Map */}
            <div className="relative min-h-[1000px] flex flex-col items-center">
                
                {/* Connection Path SVG */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'drop-shadow(0 0 10px rgba(0,166,81,0.2))' }}>
                    <path 
                        d="M 50% 10% C 20% 20%, 80% 30%, 50% 40% S 20% 50%, 50% 60% S 80% 70%, 50% 80%" 
                        fill="transparent" 
                        stroke="rgba(255,255,255,0.05)" 
                        strokeWidth="8" 
                        strokeLinecap="round"
                    />
                    <motion.path 
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 0.45 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M 50% 10% C 20% 20%, 80% 30%, 50% 40% S 20% 50%, 50% 60% S 80% 70%, 50% 80%" 
                        fill="transparent" 
                        stroke="url(#gradient-path)" 
                        strokeWidth="8" 
                        strokeLinecap="round"
                    />
                    <defs>
                        <linearGradient id="gradient-path" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#2f8d46" />
                            <stop offset="100%" stopColor="#4facfe" />
                        </linearGradient>
                    </defs>
                </svg>

                {milestones.map((node, index) => (
                    <div 
                        key={node.id}
                        className="relative z-10 w-full mb-24 last:mb-0"
                        style={{ paddingLeft: node.x === '70%' ? '40%' : node.x === '30%' ? '10%' : '25%' }}
                    >
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className={`flex items-center gap-6 max-w-sm`}
                        >
                            {/* Circle Node */}
                            <motion.div 
                                whileHover={{ scale: 1.1 }}
                                className={`w-20 h-20 rounded-full flex items-center justify-center relative shrink-0 border-4 transition-all duration-500 ${
                                    node.status === 'completed' 
                                    ? 'bg-gfg-primary/20 border-gfg-primary shadow-[0_0_20px_rgba(0,166,81,0.3)]' 
                                    : node.status === 'current'
                                    ? 'bg-zinc-800 border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.2)] animate-pulse'
                                    : 'bg-zinc-900 border-zinc-700'
                                }`}
                            >
                                <node.icon className={`w-8 h-8 ${
                                    node.status === 'completed' ? 'text-white' : 
                                    node.status === 'current' ? 'text-amber-500' : 'text-zinc-500'
                                }`} />
                                
                                {node.status === 'completed' && (
                                    <div className="absolute -top-1 -right-1 bg-gfg-primary rounded-full p-1 border-2 border-gfg-dark shadow-lg">
                                        <Trophy className="w-4 h-4 text-white" />
                                    </div>
                                )}
                            </motion.div>

                            {/* Node Info */}
                            <div className="space-y-1">
                                <h3 className={`text-xl font-black ${
                                    node.status === 'locked' ? 'text-zinc-500' : 'text-white'
                                }`}>
                                    {node.title}
                                </h3>
                                <p className="text-xs text-gfg-text-muted leading-relaxed italic">{node.description}</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {node.skills.map(skill => (
                                        <span key={skill} className={`text-[8px] px-2 py-0.5 rounded font-black uppercase tracking-widest ${
                                            node.status === 'locked' ? 'bg-zinc-800 text-zinc-600' : 'bg-white/5 text-zinc-400'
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
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-card p-6 border-white/5 bg-zinc-900/80 backdrop-blur-2xl flex items-center gap-12 rounded-3xl z-50 shadow-2xl">
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#2f8d46] mb-1">Rank</span>
                    <span className="text-xl font-black text-white">Elite Scholar</span>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#2f8d46] mb-1">Progress</span>
                    <div className="w-32 h-2 bg-white/5 rounded-full overflow-hidden mt-2">
                        <div className="w-[45%] h-full bg-gradient-to-r from-gfg-primary to-blue-500 shadow-[0_0_10px_rgba(0,166,81,0.5)]" />
                    </div>
                    <span className="text-[10px] font-bold text-white mt-1">45% Complete</span>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#2f8d46] mb-1">XP Earned</span>
                    <span className="text-xl font-black gradient-green">2,450</span>
                </div>
            </div>
            
            <div className="absolute top-1/4 right-0 w-64 h-64 bg-gfg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        </div>
    );
};

export default SkillMapPage;
