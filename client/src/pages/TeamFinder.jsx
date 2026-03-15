import React, { useState } from 'react';
import { Users, Mail, Code, Terminal, Search, Filter, LayoutGrid, UserCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useNavigate } from 'react-router-dom';

const TeamFinderPage = () => {
    const navigate = useNavigate();
    const [view, setView] = useState('all'); // 'all' or 'my-teams'
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSkill, setFilterSkill] = useState('All');
    
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [posts, setPosts] = useState([
        {
            id: 1,
            teamName: "Code Ninjas",
            hackathonName: "Global AI Hack 2024",
            rolesNeeded: ["Frontend Developer", "UI/UX Designer"],
            experienceLevel: "intermediate",
            description: "We are building an AI-powered study buddy. We have the backend and ML ready, need someone for the frontend.",
            contactInfo: "alex@example.com",
            author: "Alex Dev",
            isMyTeam: true
        },
        {
            id: 2,
            teamName: "Data Miners",
            hackathonName: "Campus FinTech Weekend",
            rolesNeeded: ["Backend Developer", "Data Scientist"],
            experienceLevel: "beginner",
            description: "Looking for people strong in Python and databases to build a personal finance tracker.",
            contactInfo: "maria@example.com",
            author: "Maria Garcia",
            isMyTeam: false
        },
        {
            id: 3,
            teamName: "Web Wizards",
            hackathonName: "Hack the Campus",
            rolesNeeded: ["Fullstack Developer"],
            experienceLevel: "advanced",
            description: "Developing a decentralized voting system for campus elections.",
            contactInfo: "dev@example.com",
            author: "Taylor Swift",
            isMyTeam: false
        }
    ]);

    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.teamName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             post.hackathonName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSkill = filterSkill === 'All' || post.rolesNeeded.some(r => r.includes(filterSkill));
        const matchesView = view === 'all' || post.isMyTeam;
        return matchesSearch && matchesSkill && matchesView;
    });

    const handleRequest = (id) => {
        navigate(`/dashboard/teams/request/${id}`);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center">
                        <Users className="w-8 h-8 text-[#2f8d46] mr-3" />
                        Hackathon Team Matchmaking
                    </h1>
                    <p className="text-gray-400 mt-2">Find your dream team or recruit elite talent.</p>
                </div>
                
                <div className="flex gap-3 bg-[#1e1e1e] p-1 rounded-lg border border-[#333]">
                    <button 
                        onClick={() => setView('all')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${view === 'all' ? 'bg-[#2f8d46] text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        <LayoutGrid className="w-4 h-4 inline mr-2" /> All Posts
                    </button>
                    <button 
                        onClick={() => setView('my-teams')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${view === 'my-teams' ? 'bg-[#2f8d46] text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        <UserCheck className="w-4 h-4 inline mr-2" /> My Teams
                    </button>
                    <button 
                        onClick={() => setShowCreateModal(true)}
                        className="ml-4 px-4 py-2 bg-[#2f8d46] hover:bg-[#236b35] text-white rounded-md text-sm font-bold transition-all shadow-lg active:scale-95"
                    >
                         + Create Post
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center bg-[#1e1e1e] p-4 rounded-xl border border-[#333]">
                <div className="flex-1 min-w-[300px] relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input 
                        type="text" 
                        placeholder="Search by team or hackathon..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#121212] border border-[#333] pl-10 pr-4 py-2 rounded-lg text-white outline-none focus:border-[#2f8d46] transition-colors"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500" />
                    <select 
                        value={filterSkill}
                        onChange={(e) => setFilterSkill(e.target.value)}
                        className="bg-[#121212] border border-[#333] text-gray-300 py-2 px-4 rounded-lg outline-none focus:border-[#2f8d46]"
                    >
                        <option>All</option>
                        <option>Frontend</option>
                        <option>Backend</option>
                        <option>ML</option>
                        <option>Design</option>
                    </select>
                </div>
            </div>

            <motion.div 
                layout 
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
                <AnimatePresence mode="popLayout">
                    {filteredPosts.map((post) => (
                            <motion.div 
                                key={post.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                layout
                                className="glass-card glass-card-hover p-6 relative flex flex-col group overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4">
                                    <span className="px-3 py-1 bg-[#121212] font-semibold text-[#2f8d46] border border-[#2f8d46] rounded-full text-[10px] uppercase tracking-tighter">
                                        {post.hackathonName}
                                    </span>
                                </div>

                                <div className="mb-4">
                                   <div className="flex items-center gap-2 mb-1">
                                      <h3 className="text-2xl font-bold text-white leading-tight">{post.teamName}</h3>
                                      <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                                         post.experienceLevel === 'professional' ? 'bg-amber-900/30 text-amber-500' :
                                         post.experienceLevel === 'advanced' ? 'bg-red-900/30 text-red-500' :
                                         post.experienceLevel === 'intermediate' ? 'bg-blue-900/30 text-blue-500' :
                                         'bg-green-900/30 text-green-500'
                                      }`}>
                                         {post.experienceLevel}
                                      </span>
                                   </div>
                                   <p className="text-xs text-gray-500">Founded by <span className="text-gray-300">{post.author}</span></p>
                                </div>
                                
                                <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-3 group-hover:line-clamp-none transition-all">
                                    {post.description}
                                </p>

                                <div className="mb-6">
                                    <div className="flex flex-wrap gap-2">
                                        {post.rolesNeeded.map(role => (
                                            <span key={role} className="flex items-center text-[11px] px-2.5 py-1 bg-[#121212] text-gray-300 rounded-lg border border-[#333] group-hover:border-[#2f8d46]/30 transition-colors">
                                                <Code className="w-3 h-3 mr-1.5 text-[#2f8d46]" />
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => handleRequest(post.id)}
                                        className="flex-1 btn-premium py-2.5 text-sm flex justify-center items-center"
                                    >
                                        <Terminal className="w-4 h-4 mr-2" /> Send Request
                                    </button>
                                    <a 
                                        href={`mailto:${post.contactInfo}`}
                                        className="px-4 py-2.5 bg-[#121212] border border-[#333] text-gray-300 rounded-xl hover:bg-[#2a2a2a] hover:text-white transition-all flex items-center group-hover:border-gray-500"
                                    >
                                        <Mail className="w-4 h-4" />
                                    </a>
                                </div>
                            
                            {/* Decorative background element */}
                            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-[#2f8d46]/5 rounded-full blur-2xl group-hover:bg-[#2f8d46]/10 transition-all"></div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredPosts.length === 0 && (
                <div className="text-center py-20 bg-[#1e1e1e] rounded-2xl border border-dashed border-[#333]">
                   <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                   <h3 className="text-xl font-bold text-white">No teams found</h3>
                   <p className="text-gray-500">Try adjusting your filters or search keywords.</p>
                </div>
            )}

            {/* Create Post Modal */}
            <AnimatePresence>
                {showCreateModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-2xl glass-card overflow-hidden shadow-2xl border-gfg-primary/20"
                        >
                            <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                                <h2 className="text-2xl font-black text-white">Create <span className="gradient-green">Team Request</span></h2>
                                <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form className="p-8 space-y-6 max-h-[70vh] overflow-y-auto" onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const newPost = {
                                    id: posts.length + 1,
                                    teamName: formData.get('teamName'),
                                    hackathonName: formData.get('hackathonName'),
                                    rolesNeeded: formData.get('rolesNeeded').split(','),
                                    experienceLevel: formData.get('experienceLevel'),
                                    description: formData.get('description'),
                                    skillsNeeded: formData.get('skillsNeeded'),
                                    contactInfo: "user@example.com",
                                    author: "You",
                                    isMyTeam: true
                                };
                                setPosts([newPost, ...posts]);
                                setShowCreateModal(false);
                            }}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Team Name</label>
                                        <input required name="teamName" className="input-premium" placeholder="e.g. Pixel Pioneers" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Hackathon Name</label>
                                        <input required name="hackathonName" className="input-premium" placeholder="e.g. HackGfg 2024" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Required Roles (comma separated)</label>
                                        <input required name="rolesNeeded" className="input-premium" placeholder="e.g. Frontend, Backend" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Experience Level</label>
                                        <select name="experienceLevel" className="input-premium">
                                            <option value="beginner">Beginner</option>
                                            <option value="intermediate">Intermediate</option>
                                            <option value="advanced">Advanced</option>
                                            <option value="professional">Professional</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Skills Needed</label>
                                    <input required name="skillsNeeded" className="input-premium" placeholder="e.g. React, Node, Python" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Team Description</label>
                                    <textarea required name="description" rows="4" className="input-premium resize-none" placeholder="Describe your team and project goals..."></textarea>
                                </div>

                                <div className="pt-6 border-t border-white/5 flex gap-4">
                                    <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-3 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-all">Cancel</button>
                                    <button type="submit" className="flex-[2] py-3 bg-gfg-primary text-white font-bold rounded-xl hover:bg-gfg-primary/80 transition-all shadow-lg shadow-gfg-primary/20">Publish Request</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TeamFinderPage;
