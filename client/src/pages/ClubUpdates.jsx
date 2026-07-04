import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, X, Heart, MessageSquare, Share2, Sparkles, ChevronRight, Bookmark } from 'lucide-react';

const ClubUpdates = () => {
    const [selectedPost, setSelectedPost] = useState(null);

    const posts = [
        {
            id: 1,
            title: "CampusOS Alpha Contest Results",
            description: "Check out the top performers from our latest competitive coding challenge. Congratulations to all winners!",
            content: "Detailed results of the Spring 2024 coding contest are out. We saw amazing participation with over 200 students. The top 3 winners managed to solve all 5 problems in record time. Stay tuned for the next contest!",
            date: "Mar 12, 2024",
            author: "Master Protocol Architect",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60",
            category: "Contest"
        },
        {
            id: 2,
            title: "Uplink Session: React & UI Mastery",
            description: "Join us for a hands-on workshop on building modern web applications with React and Tailwind CSS.",
            content: "We are organizing a comprehensive workshop next week. You will learn how to set up a React project, use functional components, hooks, and style everything beautifully with Tailwind CSS. Perfect for beginners and intermediates.",
            date: "Mar 10, 2024",
            author: "Event Synchronizer",
            image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
            category: "Workshop"
        },
        {
            id: 3,
            title: "Member Achievements: Global Hub Prize",
            description: "Two of our club members secured a podium finish at the Global Innovation Hackathon. Let's celebrate!",
            content: "Our members Rahul and Sneha participated in the Global Innovation Hackathon held in Bangalore. Their project on 'AI for Sustainable Farming' won the 2nd prize. This is a big moment for our club!",
            date: "Mar 05, 2024",
            author: "President",
            image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&auto=format&fit=crop&q=60",
            category: "Achievement"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-16 pb-32 px-4 relative">
            <div className="flex flex-col items-center text-center space-y-6 pt-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl flex items-center justify-center shadow-xl shadow-campus-primary/20"
                >
                    <Sparkles className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        Signal <span className="gradient-text italic">Feed</span>
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto mt-4 font-black uppercase text-[10px] tracking-[0.4em] italic leading-relaxed">
                        Authorize intelligence updates. The latest neural announcements and tactical achievements from the CampusOS network.
                    </p>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {posts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card group flex flex-col overflow-hidden border-white/5 h-[550px] cursor-pointer rounded-[3.5rem] hover:border-campus-primary/30 transition-all duration-500 shadow-2xl"
                        onClick={() => setSelectedPost(post)}
                    >
                        <div className="relative h-56 overflow-hidden">
                            <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute top-6 left-6 px-5 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl">
                                {post.category}
                            </div>
                        </div>
                        
                        <div className="p-10 flex flex-col flex-1 space-y-5 bg-black/40">
                            <div className="flex items-center gap-6 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
                                <span className="flex items-center gap-2"><Calendar size={14} className="text-campus-primary" /> {post.date}</span>
                                <span className="flex items-center gap-2"><User size={14} className="text-campus-secondary" /> {post.author}</span>
                            </div>
                            
                            <h3 className="text-2xl font-black text-white group-hover:text-campus-primary transition-colors line-clamp-2 tracking-tighter pr-4">
                                {post.title}
                            </h3>
                            
                            <p className="text-slate-400 text-[13px] font-medium italic leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity line-clamp-3">
                                "{post.description}"
                            </p>
                            
                            <div className="pt-6 mt-auto border-t border-white/5 flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-campus-primary flex items-center gap-3 transition-all">
                                    Initiate Uplink <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                </span>
                                <Bookmark size={18} className="text-slate-600 hover:text-white transition-colors" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Post View Modal */}
            <AnimatePresence>
                {selectedPost && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                            onClick={() => setSelectedPost(null)}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 50 }}
                            className="relative w-full max-w-5xl max-h-[90vh] glass-card border-white/10 overflow-y-auto no-scrollbar shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[4rem]"
                        >
                            <button 
                                onClick={() => setSelectedPost(null)}
                                className="absolute top-8 right-8 z-50 w-12 h-12 bg-white/5 hover:bg-white text-white hover:text-black rounded-full flex items-center justify-center transition-all border border-white/10 shadow-xl"
                            >
                                <X size={24} />
                            </button>

                            <div className="relative h-80 md:h-[500px]">
                                <img 
                                    src={selectedPost.image} 
                                    alt={selectedPost.title} 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                                <div className="absolute bottom-16 left-16 right-16">
                                    <span className="px-6 py-2 bg-campus-primary text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl mb-6 inline-block shadow-2xl">
                                        {selectedPost.category}
                                    </span>
                                    <h2 className="text-4xl md:text-7xl font-black text-white leading-none tracking-tighter uppercase italic">
                                        {selectedPost.title}
                                    </h2>
                                </div>
                            </div>

                            <div className="p-10 md:p-20 space-y-16">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 pb-16">
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 shadow-xl">
                                            <Calendar size={24} className="text-campus-primary" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-500 mb-1">Authorization</p>
                                            <p className="text-white font-black text-lg tracking-tight uppercase">{selectedPost.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 shadow-xl">
                                            <User size={24} className="text-campus-secondary" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-500 mb-1">Source Node</p>
                                            <p className="text-white font-black text-lg tracking-tight uppercase">{selectedPost.author}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 md:justify-end">
                                        <button className="w-14 h-14 bg-white/5 hover:bg-rose-500/20 rounded-2xl border border-white/5 text-slate-400 hover:text-rose-500 transition-all flex items-center justify-center shadow-lg"><Heart size={24} /></button>
                                        <button className="w-14 h-14 bg-white/5 hover:bg-cyan-500/20 rounded-2xl border border-white/5 text-slate-400 hover:text-cyan-500 transition-all flex items-center justify-center shadow-lg"><MessageSquare size={24} /></button>
                                        <button className="w-14 h-14 bg-white/5 hover:bg-campus-primary/20 rounded-2xl border border-white/5 text-slate-400 hover:text-campus-primary transition-all flex items-center justify-center shadow-lg"><Share2 size={24} /></button>
                                    </div>
                                </div>

                                <div className="max-w-4xl space-y-10">
                                    <p className="text-2xl md:text-3xl font-bold text-slate-300 leading-snug tracking-tight italic">
                                        "{selectedPost.description}"
                                    </p>
                                    <div className="text-lg md:text-xl text-slate-400 leading-relaxed font-medium space-y-8">
                                        <p>{selectedPost.content}</p>
                                        <p>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                                        </p>
                                    </div>
                                </div>

                                <div className="pt-16 border-t border-white/5">
                                    <button 
                                        onClick={() => setSelectedPost(null)}
                                        className="w-full md:w-auto px-12 py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-3xl hover:bg-campus-primary hover:text-white transition-all shadow-2xl active:scale-95"
                                    >
                                        Return to Feed
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ClubUpdates;
