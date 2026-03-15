import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, X, Heart, MessageSquare, Share2 } from 'lucide-react';

const ClubUpdates = () => {
    const [selectedPost, setSelectedPost] = useState(null);

    const posts = [
        {
            id: 1,
            title: "Coding Contest Results: Spring 2024",
            description: "Check out the top performers from our latest competitive coding challenge. Congratulations to all winners!",
            content: "Detailed results of the Spring 2024 coding contest are out. We saw amazing participation with over 200 students. The top 3 winners managed to solve all 5 problems in record time. Stay tuned for the next contest!",
            date: "Mar 12, 2024",
            author: "Technical Lead",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60",
            category: "Contest"
        },
        {
            id: 2,
            title: "Workshop Announcement: React & Tailwind",
            description: "Join us for a hands-on workshop on building modern web applications with React and Tailwind CSS.",
            content: "We are organizing a comprehensive workshop next week. You will learn how to set up a React project, use functional components, hooks, and style everything beautifully with Tailwind CSS. Perfect for beginners and intermediates.",
            date: "Mar 10, 2024",
            author: "Event Lead",
            image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
            category: "Workshop"
        },
        {
            id: 3,
            title: "Member Achievements: International Hackathon",
            description: "Two of our club members secured a podium finish at the Global Innovation Hackathon. Let's celebrate!",
            content: "Our members Rahul and Sneha participated in the Global Innovation Hackathon held in Bangalore. Their project on 'AI for Sustainable Farming' won the 2nd prize. This is a big moment for our club!",
            date: "Mar 05, 2024",
            author: "President",
            image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&auto=format&fit=crop&q=60",
            category: "Achievement"
        }
    ];

    return (
        <div className="space-y-10 pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white">Club <span className="gradient-green">Updates</span></h1>
                    <p className="text-gfg-text-muted mt-2">The latest news, announcements, and achievements from GFG Hub.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card glass-card-hover group flex flex-col overflow-hidden border-white/5 h-full cursor-pointer"
                        onClick={() => setSelectedPost(post)}
                    >
                        <div className="relative h-48 overflow-hidden">
                            <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute top-4 left-4 px-3 py-1 bg-gfg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                                {post.category}
                            </div>
                        </div>
                        
                        <div className="p-6 flex flex-col flex-1 space-y-4">
                            <div className="flex items-center gap-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><Calendar size={12} className="text-gfg-primary" /> {post.date}</span>
                                <span className="flex items-center gap-1.5"><User size={12} className="text-gfg-primary" /> {post.author}</span>
                            </div>
                            
                            <h3 className="text-xl font-bold text-white group-hover:text-gfg-primary transition-colors line-clamp-2 leading-tight">
                                {post.title}
                            </h3>
                            
                            <p className="text-gfg-text-muted text-sm line-clamp-3 leading-relaxed">
                                {post.description}
                            </p>
                            
                            <div className="pt-4 mt-auto border-t border-white/5 flex items-center justify-between">
                                <span className="text-xs font-black uppercase tracking-widest text-gfg-primary flex items-center gap-2 group-hover:gap-3 transition-all">
                                    Read More <ArrowRight size={14} />
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Post View Modal */}
            <AnimatePresence>
                {selectedPost && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-gfg-dark/95 backdrop-blur-sm"
                            onClick={() => setSelectedPost(null)}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-4xl max-h-[90vh] glass-card border-gfg-primary/20 overflow-y-auto overflow-x-hidden no-scrollbar shadow-2xl shadow-gfg-primary/10"
                        >
                            <button 
                                onClick={() => setSelectedPost(null)}
                                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-colors border border-white/10"
                            >
                                <X size={20} />
                            </button>

                            <div className="relative h-64 md:h-96">
                                <img 
                                    src={selectedPost.image} 
                                    alt={selectedPost.title} 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gfg-dark via-gfg-dark/20 to-transparent" />
                                <div className="absolute bottom-10 left-10 right-10">
                                    <span className="px-4 py-1.5 bg-gfg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4 inline-block shadow-lg shadow-gfg-primary/30">
                                        {selectedPost.category}
                                    </span>
                                    <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                                        {selectedPost.title}
                                    </h2>
                                </div>
                            </div>

                            <div className="p-10 md:p-14 space-y-10">
                                <div className="flex flex-wrap items-center gap-8 border-b border-white/5 pb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gfg-primary/10 flex items-center justify-center text-gfg-primary">
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Published On</p>
                                            <p className="text-white font-bold">{selectedPost.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gfg-primary/10 flex items-center justify-center text-gfg-primary">
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Author</p>
                                            <p className="text-white font-bold">{selectedPost.author}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="ml-auto flex items-center gap-3">
                                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-zinc-400 hover:text-rose-500 transition-all"><Heart size={20} /></button>
                                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-zinc-400 hover:text-sky-500 transition-all"><MessageSquare size={20} /></button>
                                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-zinc-400 hover:text-emerald-500 transition-all"><Share2 size={20} /></button>
                                    </div>
                                </div>

                                <div className="prose prose-invert max-w-none">
                                    <p className="text-xl text-gfg-text-muted leading-relaxed font-medium">
                                        {selectedPost.description}
                                    </p>
                                    <p className="text-lg text-white/80 leading-relaxed mt-6">
                                        {selectedPost.content}
                                    </p>
                                    <p className="text-lg text-white/80 leading-relaxed mt-6">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                                    </p>
                                </div>

                                <div className="pt-10 border-t border-white/5">
                                    <button 
                                        onClick={() => setSelectedPost(null)}
                                        className="btn-premium px-10"
                                    >
                                        Back to Updates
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
