import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, FolderOpen, ExternalLink, Download, Search, Filter, Sparkles, ChevronRight, Zap, Target } from 'lucide-react';

const Resources = () => {
    const categories = ["All", "DSA Sheets", "Web Dev Roadmaps", "Interview Prep", "AI/ML"];
    const [activeTab, setActiveTab] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const resources = [
        {
            id: 1,
            title: "CampusOS SDE Protocol",
            category: "DSA Sheets",
            description: "Curated 150+ problems for Top Tech Interviews. Optimized for high-performance cognitive development.",
            link: "#",
            level: "Advanced"
        },
        {
            id: 2,
            title: "Neural Frontend Roadmap 2024",
            category: "Web Dev Roadmaps",
            description: "Step-by-step guide to becoming a modern frontend architect. Mastering the Liquid Glass aesthetic.",
            link: "#",
            level: "Intermediate"
        },
        {
            id: 3,
            title: "System Design Core",
            category: "Interview Prep",
            description: "Master the blueprint of large-scale distributed systems and high-throughput architectures.",
            link: "#",
            level: "Pro"
        },
        {
            id: 4,
            title: "Cognitive AI Crash Course",
            category: "AI/ML",
            description: "A fast-paced, practical introduction to neural networks and machine learning protocols.",
            link: "#",
            level: "Beginner"
        }
    ];

    const filteredResources = resources.filter(r => 
        (activeTab === "All" || r.category === activeTab) &&
        (r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="max-w-7xl mx-auto space-y-16 pb-32 px-4 relative">
            <div className="flex flex-col items-center text-center space-y-6 pt-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl flex items-center justify-center shadow-xl shadow-campus-primary/20"
                >
                    <BookOpen className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        Knowledge <span className="gradient-text italic">Vault</span>
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto mt-4 font-black uppercase text-[10px] tracking-[0.4em] italic leading-relaxed">
                        Accessing encrypted learning materials, roadmaps, and tactical interview protocols from the central intelligence hub.
                    </p>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
                {/* Sidebar Filter */}
                <div className="lg:col-span-1 space-y-8 sticky top-32">
                    <div className="glass-card p-8 border-white/5 bg-black/40 rounded-[2.5rem] shadow-2xl">
                        <div className="relative mb-8">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                            <input 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search Protocols..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs text-white placeholder:text-slate-600 outline-none focus:border-campus-primary/50 transition-all font-bold"
                            />
                        </div>

                        <div className="space-y-2">
                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-600 mb-4 ml-2">Categories</p>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveTab(cat)}
                                    className={`w-full text-left px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-between group ${
                                        activeTab === cat 
                                            ? 'bg-campus-primary text-white shadow-lg shadow-campus-primary/20' 
                                            : 'text-slate-500 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    {cat}
                                    <ChevronRight size={14} className={`${activeTab === cat ? 'translate-x-0' : '-translate-x-2 opacity-0'} group-hover:opacity-100 group-hover:translate-x-0 transition-all`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 bg-gradient-to-br from-campus-secondary/10 to-transparent border-white/5 rounded-[2.5rem]">
                        <div className="flex items-center gap-3 mb-4">
                            <Zap className="text-campus-secondary w-5 h-5" />
                            <h4 className="text-sm font-black text-white uppercase tracking-tighter">OS Contribution</h4>
                        </div>
                        <p className="text-[10px] text-slate-500 font-medium italic leading-relaxed mb-6">Found a high-value resource? Synchronize it with the network.</p>
                        <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all">
                            Submit Entry
                        </button>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <AnimatePresence mode='popLayout'>
                            {filteredResources.map((resource, index) => (
                                <motion.div 
                                    layout
                                    key={resource.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="glass-card border-white/5 rounded-[3rem] p-10 hover:border-campus-primary/30 transition-all duration-500 group flex flex-col h-[400px] bg-black/40 shadow-2xl relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <Target size={120} className="text-white" />
                                    </div>

                                    <div className="flex items-start justify-between mb-8 relative z-10">
                                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform shadow-xl">
                                            <FolderOpen className="w-7 h-7 text-campus-primary" />
                                        </div>
                                        <span className="text-[9px] font-black px-4 py-2 bg-campus-secondary/10 text-campus-secondary rounded-full border border-campus-secondary/20 uppercase tracking-widest">
                                            {resource.level}
                                        </span>
                                    </div>
                                    
                                    <div className="flex-1 space-y-4 relative z-10">
                                        <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">{resource.category}</p>
                                        <h3 className="text-2xl font-black text-white group-hover:text-campus-primary transition-colors tracking-tighter pr-8">
                                            {resource.title}
                                        </h3>
                                        <p className="text-[13px] text-slate-400 font-medium italic leading-relaxed line-clamp-3">
                                            "{resource.description}"
                                        </p>
                                    </div>
                                    
                                    <div className="pt-8 mt-auto border-t border-white/5 flex items-center justify-between relative z-10">
                                        <a 
                                            href={resource.link} 
                                            className="text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-3 group/link"
                                        >
                                            <Download className="w-4 h-4 text-campus-primary group-hover/link:animate-bounce" /> 
                                            Decrypt Protocol
                                        </a>
                                        <Sparkles size={16} className="text-slate-800 group-hover:text-amber-500 transition-colors" />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredResources.length === 0 && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-40 glass-card rounded-[3rem] border-dashed border-white/10"
                        >
                            <Search size={48} className="text-slate-700 mb-6" />
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Null Result</h3>
                            <p className="text-slate-500 text-xs font-black tracking-widest uppercase mt-2">No matching intelligence entries found.</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Resources;
