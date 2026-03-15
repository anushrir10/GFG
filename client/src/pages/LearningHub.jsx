import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Code, Cpu, Database, Layout, BookOpen, ExternalLink, Search, Star, Trophy, Briefcase, Brain, Globe, Smartphone } from 'lucide-react';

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
            icon: <Database className="text-rose-400" />,
            link: 'https://www.geeksforgeeks.org/data-structures/',
            difficulty: 'Intermediate',
            isRecommended: true
        },
        {
            id: 2,
            category: 'Web Development',
            title: 'Full Stack Mastery',
            description: 'Learn MERN stack with real-world projects and deployment.',
            icon: <Globe className="text-emerald-400" />,
            link: 'https://www.geeksforgeeks.org/web-development/',
            difficulty: 'Beginner',
            isRecommended: true
        },
        {
            id: 3,
            category: 'Interview Prep',
            title: 'MAANG Interview Guide',
            description: 'Mock interviews, HR tips, and top 100 coding questions.',
            icon: <Briefcase className="text-blue-400" />,
            link: 'https://www.geeksforgeeks.org/complete-interview-preparation-for-maang-and-top-product-based-companies/',
            difficulty: 'Advanced',
            isRecommended: false
        },
        {
            id: 4,
            category: 'Machine Learning',
            title: 'Applied AI with Python',
            description: 'Master regression, classification, and neural networks.',
            icon: <Brain className="text-indigo-400" />,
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
            icon: <Smartphone className="text-purple-400" />,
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
            <div className="text-center space-y-4 mb-16">
                <h1 className="text-4xl md:text-5xl font-black text-white">
                    Learning <span className="gradient-green">Hub</span>
                </h1>
                <p className="text-gfg-text-muted max-w-2xl mx-auto">
                    Curated resources to accelerate your technical journey. From competitive programming to specialized tracks.
                </p>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-6 mb-12 items-center justify-between">
                <div className="relative w-full lg:max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
                    <input 
                        type="text"
                        placeholder="Search resources, topics, or skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-premium pl-14"
                    />
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat)}
                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === cat 
                                ? 'bg-gfg-primary text-white shadow-lg' 
                                : 'bg-white/5 text-zinc-500 hover:text-white hover:bg-white/10'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Recommended Section */}
            {activeTab === 'All' && searchTerm === '' && (
                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-8">
                        <Star className="text-amber-500 fill-amber-500" size={24} />
                        <h2 className="text-2xl font-black text-white px-2">Recommended for <span className="gradient-green">You</span></h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {recommended.map(res => (
                            <motion.div 
                                key={`rec-${res.id}`}
                                whileHover={{ scale: 1.02 }}
                                className="glass-card p-1 text-white overflow-hidden group border-gfg-primary/20"
                            >
                                <div className="p-8 h-full bg-gfg-dark/80 rounded-[calc(1.5rem-4px)] flex gap-6 items-start relative">
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 group-hover:border-gfg-primary/30 transition-colors">
                                        {React.cloneElement(res.icon, { size: 32 })}
                                    </div>
                                    <div className="space-y-3 flex-1">
                                        <div className="flex justify-between items-start">
                                            <span className="text-[10px] font-black uppercase text-gfg-primary tracking-widest">{res.category}</span>
                                            <span className={`text-[8px] px-2 py-0.5 rounded font-black uppercase ${
                                                res.difficulty === 'Advanced' ? 'bg-rose-500 text-white' :
                                                res.difficulty === 'Intermediate' ? 'bg-amber-500 text-white' :
                                                'bg-emerald-500 text-white'
                                            }`}>
                                                {res.difficulty}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-black">{res.title}</h3>
                                        <p className="text-gfg-text-muted text-sm leading-relaxed">{res.description}</p>
                                        <a href={res.link} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-gfg-primary font-bold text-sm hover:gap-4 transition-all">
                                            Explore Resource <ExternalLink size={14} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Resource Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredResources.map((res, i) => (
                        <motion.div
                            key={res.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: i * 0.05 }}
                            layout
                            className="glass-card p-8 space-y-6 group hover:border-gfg-primary/30 transition-all flex flex-col"
                        >
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 group-hover:bg-gfg-primary/10 transition-colors">
                                {res.icon}
                            </div>
                            <div className="space-y-2 flex-1">
                                <span className="text-[9px] font-black uppercase text-zinc-500 tracking-[0.2em]">{res.category}</span>
                                <h3 className="text-xl font-black text-white">{res.title}</h3>
                                <p className="text-gfg-text-muted text-xs leading-relaxed line-clamp-2">{res.description}</p>
                            </div>
                            <a 
                                href={res.link} 
                                target="_blank" 
                                rel="noopener"
                                className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-black uppercase tracking-widest hover:bg-gfg-primary hover:border-gfg-primary transition-all flex items-center justify-center gap-2 shadow-lg"
                            >
                                Start Path <ExternalLink size={14} />
                            </a>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredResources.length === 0 && (
                <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                    <BookOpen size={48} className="mx-auto text-zinc-700 mb-4" />
                    <h3 className="text-xl font-black text-zinc-500">No resources found matching your search.</h3>
                    <button onClick={() => {setSearchTerm(''); setActiveTab('All');}} className="mt-4 text-gfg-primary font-bold hover:underline">Clear all filters</button>
                </div>
            )}
        </div>
    );
};

const Zap = (props) => (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
);

export default LearningHub;
