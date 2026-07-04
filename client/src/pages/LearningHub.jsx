import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Code, Cpu, Database, Layout, BookOpen, ExternalLink, Search, Star, Trophy, Briefcase, Brain, Globe, Smartphone, Zap, Sparkles, ChevronRight, Binary } from 'lucide-react';

const LearningHub = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('All');

    const categories = ['All', 'Competitive Programming', 'Web Development', 'Interview Prep', 'Machine Learning'];

    const resources = [
        {
            id: 1,
            category: 'Competitive Programming',
            title: 'DSA Roadmap 2024',
            description: 'Comprehensive guide from basic arrays to advanced graph algorithms.',
            icon: <Binary className="text-campus-primary" />,
            link: 'https://www.geeksforgeeks.org/data-structures/',
            difficulty: 'Intermediate',
            isRecommended: true
        },
        {
            id: 2,
            category: 'Web Development',
            title: 'Full Stack Mastery',
            description: 'Learn MERN stack with real-world projects and deployment.',
            icon: <Globe className="text-cyan-400" />,
            link: 'https://www.geeksforgeeks.org/web-development/',
            difficulty: 'Beginner',
            isRecommended: true
        },
        {
            id: 3,
            category: 'Interview Prep',
            title: 'MAANG Interview Guide',
            description: 'Mock interviews, HR tips, and top 100 coding questions.',
            icon: <Briefcase className="text-indigo-400" />,
            link: 'https://www.geeksforgeeks.org/complete-interview-preparation-for-maang-and-top-product-based-companies/',
            difficulty: 'Advanced',
            isRecommended: false
        },
        {
            id: 4,
            category: 'Machine Learning',
            title: 'Applied AI with Python',
            description: 'Master regression, classification, and neural networks.',
            icon: <Brain className="text-fuchsia-400" />,
            link: 'https://www.geeksforgeeks.org/machine-learning/',
            difficulty: 'Intermediate',
            isRecommended: false
        },
        {
            id: 5,
            category: 'Competitive Programming',
            title: 'Dynamic Programming Masterclass',
            description: 'Solving complex problems using Memoization and Tabulation.',
            icon: <Zap className="text-amber-400" />,
            link: 'https://www.geeksforgeeks.org/dynamic-programming/',
            difficulty: 'Advanced',
            isRecommended: false
        },
        {
            id: 6,
            category: 'Web Development',
            title: 'Backend Engineering',
            description: 'Scalable system design, SQL vs NoSQL, and API development.',
            icon: <Smartphone className="text-emerald-400" />,
            link: 'https://www.geeksforgeeks.org/backend-development-tutorial/',
            difficulty: 'Intermediate',
            isRecommended: false
        }
    ];

    const filteredResources = resources.filter(res => {
        const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             res.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTab = activeTab === 'All' || res.category === activeTab;
        return matchesSearch && matchesTab;
    });

    const recommended = resources.filter(res => res.isRecommended);

    return (
        <div className="max-w-7xl mx-auto pb-32 px-4 relative">
            <div className="flex flex-col items-center text-center space-y-6 mb-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-campus-primary/20"
                >
                    <BookOpen className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        Knowledge <span className="gradient-text italic">Protocol</span>
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto mt-4 font-black uppercase text-[10px] tracking-[0.4em] italic">
                        Accelerate your neural development through curated resource nodes.
                    </p>
                </motion.div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-10 mb-16 items-center justify-between">
                <div className="relative w-full lg:max-w-xl">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                    <input 
                        type="text"
                        placeholder="Search resource nodes or skill signatures..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/5 pl-16 pr-6 py-5 rounded-[2rem] text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-600 shadow-inner backdrop-blur-md"
                    />
                </div>
                <div className="flex flex-wrap gap-3 justify-center bg-white/5 p-2 rounded-[2.5rem] border border-white/5 backdrop-blur-3xl">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat)}
                            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                                activeTab === cat 
                                ? 'bg-white text-black shadow-xl ring-1 ring-white/20' 
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Recommended Section */}
            {activeTab === 'All' && searchTerm === '' && (
                <div className="mb-24">
                    <div className="flex items-center gap-4 mb-10 px-4">
                        <Sparkles className="text-campus-accent animate-pulse" size={24} />
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Primary <span className="text-campus-primary italic">Incursions</span></h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {recommended.map((res, idx) => (
                            <motion.div 
                                key={`rec-${res.id}`}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.01 }}
                                className="glass-card p-2 text-white overflow-hidden group border-white/5 rounded-[3.5rem]"
                            >
                                <div className="p-10 h-full bg-black/40 rounded-[3rem] flex flex-col sm:flex-row gap-8 items-start relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-campus-primary/10 to-transparent blur-3xl pointer-events-none" />
                                    
                                    <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 group-hover:border-campus-primary/30 transition-all duration-500 shadow-xl group-hover:shadow-campus-primary/10">
                                        {React.cloneElement(res.icon, { size: 40 })}
                                    </div>
                                    <div className="space-y-4 flex-1 relative z-10">
                                        <div className="flex justify-between items-start">
                                            <span className="text-[10px] font-black uppercase text-campus-primary tracking-[0.3em]">{res.category}</span>
                                            <span className={`text-[8px] px-3 py-1 rounded-xl font-black uppercase tracking-widest border border-white/10 ${
                                                res.difficulty === 'Advanced' ? 'bg-rose-500/10 text-rose-500' :
                                                res.difficulty === 'Intermediate' ? 'bg-amber-500/10 text-amber-500' :
                                                'bg-emerald-500/10 text-emerald-500'
                                            }`}>
                                                {res.difficulty}
                                            </span>
                                        </div>
                                        <h3 className="text-3xl font-black tracking-tighter group-hover:text-campus-primary transition-colors">{res.title}</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed font-medium italic opacity-80 decoration-campus-primary/20">"{res.description}"</p>
                                        <a 
                                            href={res.link} 
                                            target="_blank" 
                                            rel="noopener" 
                                            className="inline-flex items-center gap-3 text-white font-black uppercase text-[10px] tracking-[0.2em] group/link hover:text-campus-primary transition-all pt-2"
                                        >
                                            Initiate uplink <ChevronRight size={16} className="group-hover/link:translate-x-2 transition-transform text-campus-primary" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Resource Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <AnimatePresence mode="popLayout">
                    {filteredResources.map((res, i) => (
                        <motion.div
                            key={res.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: i * 0.05 }}
                            layout
                            className="glass-card p-10 space-y-8 group border-white/5 rounded-[3rem] hover:border-campus-primary/30 transition-all duration-500 flex flex-col"
                        >
                            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5 group-hover:bg-campus-primary/10 transition-all duration-500 shadow-lg">
                                {React.cloneElement(res.icon, { size: 28 })}
                            </div>
                            <div className="space-y-4 flex-1">
                                <span className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">{res.category}</span>
                                <h3 className="text-2xl font-black text-white tracking-tighter leading-tight group-hover:text-campus-primary transition-colors">{res.title}</h3>
                                <p className="text-slate-400 text-xs font-medium italic leading-relaxed line-clamp-2 opacity-70 group-hover:opacity-100 transition-opacity">"{res.description}"</p>
                            </div>
                            <a 
                                href={res.link} 
                                target="_blank" 
                                rel="noopener"
                                className="w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center gap-3 shadow-xl group-active:scale-95"
                            >
                                Access Core <ExternalLink size={16} className="text-campus-primary" />
                            </a>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredResources.length === 0 && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-32 bg-white/5 rounded-[4rem] border border-dashed border-white/10"
                >
                    <BookOpen size={64} className="mx-auto text-slate-700 mb-6" />
                    <h3 className="text-3xl font-black text-white tracking-tighter mb-2">Zero Matches Found</h3>
                    <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-[10px]">The database contains no nodes for your current search parameters.</p>
                    <button 
                        onClick={() => {setSearchTerm(''); setActiveTab('All');}} 
                        className="mt-8 px-8 py-3 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-campus-primary hover:text-white transition-all shadow-xl"
                    >
                        Reset Protocol
                    </button>
                </motion.div>
            )}
            
            {/* Background elements */}
            <div className="absolute top-1/4 -right-20 w-80 h-80 bg-campus-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-campus-secondary/5 rounded-full blur-[120px] pointer-events-none" />
        </div>
    );
};

export default LearningHub;
