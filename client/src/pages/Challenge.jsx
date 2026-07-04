import React, { useState } from 'react';
import { Target, Link as LinkIcon, ExternalLink, Sparkles, ChevronLeft, ArrowRight, Brain, Trophy, Zap, Clock, ShieldCheck, Activity, Target as TargetIcon, Cpu, Globe, FlaskConical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeEditor from '../components/Challenges/CodeEditor';

const ChallengePage = () => {
    const [selectedProblem, setSelectedProblem] = useState(null);

    const allProblems = [
        { 
            id: 1, 
            title: "Neural Path Trace: Longest Substring", 
            difficulty: "Medium", 
            platform: "LeetCode", 
            link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
            description: "Develop a protocol to identify the maximum span of a neural sequence 's' that contains zero redundant nodes.",
            examples: [
                { input: "s = \"abcabcbb\"", output: "3", explanation: "The sequence \"abc\" maintains a unique node density of 3." },
                { input: "s = \"bbbbb\"", output: "1", explanation: "Individual node \"b\" is the only unique sequence possible." }
            ],
            constraints: [
                "0 <= s.length <= 5 * 10^4",
                "Nodes consists of standard ASCII character sets."
            ]
        },
        { 
            id: 2, 
            title: "Binary Summation: Target Link", 
            difficulty: "Easy", 
            platform: "LeetCode", 
            link: "https://leetcode.com/problems/two-sum/",
            description: "Given an localized array of data integers 'nums' and a target 'target', synchronize the indices of the two units that aggregate to the target value.",
            examples: [
                { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Nodes at index 0 and 1 (2 + 7) satisfy the target requirement." }
            ],
            constraints: [
                "2 <= nums.length <= 10^4",
                "Exactly one valid synchronization exists."
            ]
        },
        { 
            id: 3, 
            title: "Matrix Sync: Median Overlay", 
            difficulty: "Hard", 
            platform: "LeetCode", 
            link: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
            description: "Synthesize two sorted data streams 'nums1' and 'nums2' into a single median value representing the core of the combined neural network.",
            examples: [
                { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000", explanation: "Synthesized array = [1,2,3], core median identifies as 2.0." }
            ],
            constraints: [
                "Stream lengths are optimized for real-time processing.",
                "Temporal complexity must not exceed logarithmic bounds."
            ]
        },
        { 
            id: 4, 
            title: "Neural Tree Root: Validation Protocol", 
            difficulty: "Medium", 
            platform: "LeetCode", 
            link: "https://leetcode.com/problems/validate-binary-search-tree/",
            description: "Verify the structural integrity of a neural tree core to ensure it adheres to the Binary Search Tree protocol.",
            examples: [
                { input: "root = [2,1,3]", output: "true" }
            ],
            constraints: [
                "Node population ranges from [1, 10^4].",
                "Node values are bounded by signed 32-bit integers."
            ]
        }
    ];

    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const todayIndex = dayOfYear % allProblems.length;
    const yesterdayIndex = (dayOfYear - 1 + allProblems.length) % allProblems.length;

    const problems = [
        { ...allProblems[todayIndex], datePosted: "Protocol Today" },
        { ...allProblems[yesterdayIndex], datePosted: "Archived Yesterday" }
    ];

    if (selectedProblem) {
        return (
            <div className="max-w-7xl mx-auto pb-40 px-4">
                <button 
                    onClick={() => setSelectedProblem(null)}
                    className="flex items-center text-slate-500 hover:text-white mb-12 transition-all group font-black uppercase tracking-[0.3em] text-[10px]"
                >
                    <ChevronLeft className="w-4 h-4 mr-3 group-hover:-translate-x-2 transition-transform" />
                    Abort Mission Control
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-[85vh]">
                    {/* Problem Description Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col gap-10 overflow-y-auto pr-6 custom-scrollbar"
                    >
                        <div className="glass-card p-12 md:p-16 border-white/5 bg-black/40 rounded-[4rem] shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                                <FlaskConical size={120} className="text-white" />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
                                <span className={`px-5 py-2 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] border ${
                                    selectedProblem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 
                                    selectedProblem.difficulty === 'Medium' ? 'bg-campus-primary/10 text-campus-primary border-campus-primary/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]' : 
                                    'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_20px_rgba(244,63,94,0.1)]'
                                }`}>
                                    Tier: {selectedProblem.difficulty}
                                </span>
                                <div className="flex gap-4">
                                    <div className="px-5 py-2 bg-white/5 rounded-2xl border border-white/10 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-3">
                                        <Clock size={14} className="text-amber-500" /> 15m Uplink
                                    </div>
                                    <div className="px-5 py-2 bg-white/5 rounded-2xl border border-white/10 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-3">
                                        <ShieldCheck size={14} className="text-campus-secondary" /> Secure
                                    </div>
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-10 italic uppercase">{selectedProblem.title}</h1>
                            
                            <div className="space-y-6">
                                <h4 className="text-[10px] font-black text-campus-primary uppercase tracking-[0.4em] flex items-center gap-3 italic">
                                    <Activity size={14} /> Mission Objective
                                </h4>
                                <p className="text-slate-400 text-lg leading-relaxed italic font-medium">"{selectedProblem.description}"</p>
                            </div>

                            {selectedProblem.examples && (
                                <div className="space-y-10 pt-16 mt-16 border-t border-white/5">
                                    <h4 className="text-[10px] font-black text-campus-secondary uppercase tracking-[0.4em] flex items-center gap-3 italic">
                                        <TargetIcon size={14} /> Neural Testbeds
                                    </h4>
                                    {selectedProblem.examples.map((ex, i) => (
                                        <div key={i} className="bg-black/40 rounded-[2.5rem] p-10 border border-white/5 space-y-6 relative overflow-hidden group/ex hover:border-white/10 transition-all">
                                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover/ex:opacity-20 transition-opacity">
                                                <Zap size={80} className="text-white" />
                                            </div>
                                            <div className="space-y-4 font-mono text-sm leading-relaxed">
                                                <p className="text-slate-300 flex items-start"><span className="text-campus-primary font-black uppercase mr-6 tracking-tighter shrink-0 w-24 italic text-[10px]">Data Input:</span> {ex.input}</p>
                                                <p className="text-slate-300 flex items-start"><span className="text-campus-secondary font-black uppercase mr-6 tracking-tighter shrink-0 w-24 italic text-[10px]">Expected:</span> {ex.output}</p>
                                            </div>
                                            {ex.explanation && (
                                                <div className="pt-6 border-t border-white/5">
                                                    <p className="text-[10px] italic text-slate-600 font-bold uppercase tracking-widest leading-loose">Core Logic: {ex.explanation}</p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {selectedProblem.constraints && (
                                <div className="space-y-8 pt-16 mt-16 border-t border-white/5">
                                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] italic">Operational Constraints</h4>
                                    <ul className="space-y-4">
                                        {selectedProblem.constraints.map((c, i) => (
                                            <li key={i} className="flex items-start gap-5 text-xs text-slate-500 font-mono italic">
                                                <div className="w-1.5 h-1.5 rounded-full bg-campus-primary mt-1.5 shrink-0 shadow-[0_0_10px_#6366F1]" />
                                                {c}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Editor Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="h-full rounded-[4rem] overflow-hidden border border-white/5 shadow-2xl relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-campus-primary/5 to-transparent pointer-events-none" />
                        <CodeEditor problem={selectedProblem} onBack={() => setSelectedProblem(null)} />
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto pb-40 px-6">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10"
            >
                <div className="space-y-6">
                    <span className="px-6 py-2 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-campus-primary">Neural Skill Acquisition</span>
                    <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.8] pt-4">
                        Daily <span className="gradient-text">Missions</span>
                    </h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] italic">Maximize node processing power and local streaking protocols.</p>
                </div>
                <div className="hidden lg:block bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-3xl">
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-campus-primary/20 rounded-2xl flex items-center justify-center text-campus-primary border border-campus-primary/30">
                            <Trophy size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Rank</p>
                            <p className="text-2xl font-black text-white uppercase italic">#142 <span className="text-[12px] text-campus-secondary ml-2">+12 Today</span></p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="space-y-12">
                {problems.map((prob, index) => (
                    <motion.div 
                        key={prob.id}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative group glass-card p-12 md:p-16 overflow-hidden rounded-[4.5rem] transition-all duration-700 hover:shadow-[0_0_100px_rgba(99,102,241,0.1)] border border-white/5 ${index === 0 ? 'bg-gradient-to-br from-campus-primary/5 to-black/40 ring-1 ring-campus-primary/20' : 'bg-black/40'}`}
                    >
                        {index === 0 && (
                            <div className="absolute top-0 right-16 px-10 py-4 bg-campus-primary rounded-b-[2rem] shadow-2xl">
                                <span className="text-white text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3">
                                    <Sparkles className="w-5 h-5 animate-pulse" /> Active Uplink
                                </span>
                            </div>
                        )}
                        
                        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-12 relative z-10">
                            <div className="flex-1 space-y-8">
                                <div className="flex items-center gap-6 flex-wrap">
                                    <span className={`px-5 py-2 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] border ${
                                        prob.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                        prob.difficulty === 'Medium' ? 'bg-campus-primary/10 text-campus-primary border-campus-primary/20' : 
                                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                    }`}>
                                        Tier: {prob.difficulty}
                                    </span>
                                    <div className="flex items-center gap-3 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] italic">
                                        <Globe size={16} className="text-sky-500" />
                                        {prob.platform} Node
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] italic">
                                        <Cpu size={16} className="text-amber-500" />
                                        ID {prob.id} // {prob.datePosted}
                                    </div>
                                </div>

                                <h3 className="text-4xl md:text-6xl font-black text-white group-hover:text-campus-primary transition-colors leading-[0.9] tracking-tighter uppercase italic">{prob.title}</h3>
                                
                                <p className="text-slate-500 max-w-2xl font-medium text-lg italic leading-relaxed">"{prob.description}"</p>
                            </div>

                            <button 
                                onClick={() => setSelectedProblem(prob)}
                                className="w-full lg:w-auto px-16 py-8 bg-white text-black rounded-[2.5rem] font-black text-[12px] uppercase tracking-[0.4em] hover:bg-campus-primary hover:text-white transition-all duration-500 shadow-2xl flex items-center justify-center gap-6 group/btn active:scale-95"
                            >
                                Initiate Protocol <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-3 transition-transform" />
                            </button>
                        </div>

                        {/* Background subtle icon */}
                        <div className="absolute -bottom-20 -right-20 opacity-[0.02] group-hover:opacity-10 transition-all duration-1000 rotate-12 group-hover:rotate-0">
                            <TargetIcon size={400} className="text-white" />
                        </div>
                    </motion.div>
                ))}

                {/* Additional Challenges Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
                    {allProblems.filter(p => !problems.find(op => op.id === p.id)).map((prob, i) => (
                        <motion.div 
                            key={prob.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            onClick={() => setSelectedProblem(prob)}
                            className="glass-card p-12 bg-black/40 border-white/5 hover:border-campus-primary/30 cursor-pointer group transition-all duration-700 rounded-[3.5rem] relative overflow-hidden shadow-xl"
                        >
                            <div className="flex justify-between items-start mb-10 relative z-10">
                                <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl border ${
                                    prob.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                    prob.difficulty === 'Medium' ? 'bg-campus-primary/10 text-campus-primary border-campus-primary/20' : 
                                    'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                }`}>
                                    {prob.difficulty}
                                </span>
                                <Trophy size={20} className="text-slate-800 group-hover:text-campus-secondary transition-all group-hover:scale-125" />
                            </div>
                            <h4 className="text-2xl font-black text-white group-hover:text-campus-primary transition-colors tracking-tighter leading-tight mb-10 relative z-10 italic uppercase">{prob.title}</h4>
                            <div className="flex items-center gap-6 relative z-10">
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] group-hover:text-white transition-colors">
                                    + {prob.difficulty === 'Easy' ? '100' : prob.difficulty === 'Medium' ? '300' : '500'} Neural XP
                                </span>
                                <div className="flex-1 h-[1px] bg-white/5" />
                                <Zap size={18} className="text-campus-primary animate-pulse" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            
            {/* Background elements */}
            <div className="fixed top-1/2 left-0 w-[500px] h-[500px] bg-campus-primary/5 rounded-full blur-[150px] -translate-x-1/2 pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-campus-secondary/5 rounded-full blur-[150px] translate-x-1/4 pointer-events-none" />
        </div>
    );
};

export default ChallengePage;
