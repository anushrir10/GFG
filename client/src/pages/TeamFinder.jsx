import { Users, Mail, Code, Terminal, Search, Filter, LayoutGrid, UserCheck, X, Trash2, Loader2, Sparkles, Plus, Zap, Cpu, ArrowRight, ShieldCheck, Activity, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import GlassCard from '../components/UI/GlassCard';
import PrimaryButton from '../components/UI/PrimaryButton';

const TeamFinderPage = () => {
    const navigate = useNavigate();
    const { user: authUser } = useAuth();
    const [view, setView] = useState('all'); // 'all' or 'my-teams'
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSkill, setFilterSkill] = useState('All');
    const [loading, setLoading] = useState(true);
    
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [posts, setPosts] = useState([]);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/teamposts');
            setPosts(res.data);
        } catch (err) {
            console.error('Failed to fetch posts:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.teamName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             post.hackathonName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSkill = filterSkill === 'All' || post.rolesNeeded.some(r => r.toLowerCase().includes(filterSkill.toLowerCase()));
        
        const isMyPost = post.author?._id === authUser?._id;
        const matchesView = view === 'all' || isMyPost;
        
        return matchesSearch && matchesSkill && matchesView;
    });

    const handleRequest = (id) => {
        navigate(`/dashboard/teams/request/${id}`);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this team request?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/teamposts/${id}`, {
                headers: { 'x-auth-token': token }
            });
            setPosts(prev => prev.filter(p => p._id !== id));
        } catch (err) {
            console.error('Failed to delete post:', err);
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-24 pb-40 px-6">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.3)] border border-white/20">
                            <Users className="w-10 h-10 text-white" />
                        </div>
                        <div className="space-y-2">
                           <span className="px-6 py-1.5 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.4em] text-campus-primary italic">Collaborative Intelligence</span>
                            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.8]">
                                Global <span className="gradient-text">Nodes</span>
                            </h1>
                        </div>
                    </div>
                    <p className="text-slate-500 max-w-xl font-black italic uppercase text-[10px] tracking-[0.5em] leading-relaxed pt-2">Synchronize with elite builders and technical specialists across the CampusOS neural network.</p>
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-wrap gap-4 items-center bg-black/40 p-3 rounded-[3rem] border border-white/5 backdrop-blur-3xl shadow-2xl ring-1 ring-white/5"
                >
                    <button 
                        onClick={() => setView('all')}
                        className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 italic flex items-center gap-3 font-bold ${view === 'all' ? 'bg-white text-black shadow-2xl scale-105' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                        <LayoutGrid className="w-4 h-4" /> All Sectors
                    </button>
                    <button 
                        onClick={() => setView('my-teams')}
                        className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 italic flex items-center gap-3 font-bold ${view === 'my-teams' ? 'bg-white text-black shadow-2xl scale-105' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                        <UserCheck className="w-4 h-4" /> Personal Sync
                    </button>
                    <PrimaryButton 
                        onClick={() => setShowCreateModal(true)}
                        className="px-8 py-4 text-[10px] ml-2"
                    >
                        <Plus className="w-4 h-4" /> Deploy Listing
                    </PrimaryButton>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-8 items-center bg-black/40 p-8 rounded-[4rem] border border-white/5 backdrop-blur-3xl shadow-2xl relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-campus-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div className="flex-1 min-w-[300px] relative z-10">
                    <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-text-secondary group-focus-within:text-campus-primary transition-colors" />
                    <input 
                        type="text" 
                        placeholder="Search by team or mission signature..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/40 border border-white/5 pl-16 pr-8 py-6 rounded-[2.5rem] text-white text-sm outline-none focus:border-campus-primary/30 transition-all font-medium placeholder:text-slate-800 shadow-inner group-focus-within:ring-2 ring-campus-primary/10 italic"
                    />
                </div>
                
                <div className="flex items-center gap-6 px-10 py-5 bg-black/40 rounded-[2.5rem] border border-white/5 relative z-10 hover:border-white/10 transition-colors">
                    <Filter className="w-5 h-5 text-text-secondary" />
                    <select 
                        value={filterSkill}
                        onChange={(e) => setFilterSkill(e.target.value)}
                        className="bg-transparent border-none text-text-secondary py-1 pr-10 text-[10px] font-black uppercase tracking-[0.4em] outline-none cursor-pointer italic hover:text-white transition-colors"
                    >
                        <option value="All" className="bg-slate-900">All Sectors</option>
                        <option value="Frontend" className="bg-slate-900">Frontend</option>
                        <option value="Backend" className="bg-slate-900">Backend</option>
                        <option value="ML" className="bg-slate-900">Machine Learning</option>
                        <option value="Design" className="bg-slate-900">Design</option>
                    </select>
                </div>
            </motion.div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {loading ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-40 gap-10 text-center">
                        <motion.div 
                            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-campus-primary/30 blur-3xl rounded-full" />
                            <Loader2 size={80} className="text-campus-primary relative z-10" />
                        </motion.div>
                        <div className="space-y-4">
                            <p className="text-slate-500 font-black uppercase tracking-[0.6em] text-[10px] animate-pulse italic">Scanning Neural Frequencies</p>
                            <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em]">Decrypting Node Manifests...</p>
                        </div>
                    </div>
                ) : (
                    <AnimatePresence mode="popLayout">
                        {filteredPosts.map((post, idx) => (
                            <GlassCard 
                                key={post._id}
                                className="p-12 relative flex flex-col group overflow-hidden rounded-[4.5rem] shadow-2xl"
                            >
                                <div className="absolute top-0 right-0 p-10 flex gap-4 z-20">
                                    {authUser?._id === post.author?._id && (
                                        <button 
                                            onClick={() => handleDelete(post._id)}
                                            className="p-3 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-2xl hover:bg-rose-500 hover:text-white transition-all shadow-2xl active:scale-95 group/del font-bold"
                                        >
                                            <Trash2 size={18} className="group-hover/del:scale-110 transition-transform" />
                                        </button>
                                    )}
                                    <span className="px-6 py-2.5 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-campus-secondary shadow-2xl ring-1 ring-white/5 italic">
                                        <Sparkles size={14} className="inline mr-3 -mt-1" />
                                        {post.hackathonName}
                                    </span>
                                </div>

                                <div className="mb-10 relative z-10">
                                   <div className="flex flex-wrap items-center gap-6 mb-6">
                                      <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none group-hover:text-campus-primary transition-colors uppercase italic">{post.teamName}</h3>
                                      <span className={`text-[9px] px-4 py-2 rounded-xl uppercase font-black tracking-[0.3em] border transition-all shadow-lg italic ${
                                         post.experienceLevel === 'professional' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-amber-500/5' :
                                         post.experienceLevel === 'advanced' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-rose-500/5' :
                                         post.experienceLevel === 'intermediate' ? 'bg-campus-primary/10 text-campus-primary border-campus-primary/20 shadow-campus-primary/5' :
                                         'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5'
                                      }`}>
                                         Sync: {post.experienceLevel}
                                      </span>
                                   </div>
                                   <div className="flex items-center gap-4 p-4 bg-white/5 rounded-[2rem] border border-white/5 w-fit pr-8 group/author hover:bg-white/10 transition-colors cursor-default">
                                       <div className="w-10 h-10 rounded-2xl overflow-hidden ring-2 ring-campus-primary/30 p-0.5 group-hover/author:ring-campus-primary transition-all">
                                           <img 
                                               src={post.author?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${post.author?.name || 'unknown'}`} 
                                               alt={post.author?.name}
                                               className="w-full h-full object-cover rounded-[0.85rem]"
                                           />
                                       </div>
                                       <div>
                                           <p className="text-[9px] font-black uppercase tracking-[0.4em] text-text-secondary mb-0.5">Node Commander</p>
                                           <p className="text-[11px] font-black text-slate-300 group-hover/author:text-white transition-colors">{post.author?.name || 'Unknown Entity'}</p>
                                       </div>
                                   </div>
                                </div>
                                
                                <p className="text-text-secondary text-lg mb-12 flex-1 font-medium italic leading-relaxed relative z-10 line-clamp-3 group-hover:line-clamp-none transition-all duration-700">
                                    "{post.description}"
                                </p>

                                <div className="mb-12 relative z-10">
                                    <div className="flex flex-wrap gap-3">
                                        {post.rolesNeeded.map(role => (
                                            <span key={role} className="flex items-center text-[10px] font-black uppercase tracking-[0.4em] px-5 py-3 bg-black/40 text-text-secondary rounded-2xl border border-white/5 group-hover:border-campus-primary/30 group-hover:text-campus-primary transition-all duration-500 italic">
                                                <Terminal className="w-4 h-4 mr-3" />
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-5 relative z-10">
                                    <PrimaryButton 
                                        onClick={() => handleRequest(post._id)}
                                        className="flex-1 py-7 text-[11px] font-black uppercase tracking-[0.4em] flex justify-center items-center gap-4 group/btn rounded-[2rem] shadow-2xl italic"
                                    >
                                        Execute Sync <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-3 transition-transform" />
                                    </PrimaryButton>
                                    <a 
                                        href={`mailto:${post.contactInfo}`}
                                        className="px-8 py-7 bg-white/5 text-text-secondary border border-white/10 rounded-[2rem] hover:bg-white hover:text-black transition-all duration-500 flex items-center shadow-2xl group/mail"
                                    >
                                        <Mail className="w-6 h-6 group-hover/mail:scale-110 transition-transform" />
                                    </a>
                                </div>
                            
                                {/* Decorative background icon */}
                                <div className="absolute -bottom-24 -right-24 opacity-[0.02] group-hover:opacity-10 transition-all duration-1000 rotate-12 group-hover:rotate-0 pointer-events-none">
                                    <Cpu size={400} className="text-white" />
                                </div>
                            </GlassCard>
                        ))}
                    </AnimatePresence>
                )}
            </motion.div>

            {!loading && filteredPosts.length === 0 && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-40 bg-black/20 rounded-[5rem] border-2 border-dashed border-white/5"
                >
                   <Activity className="w-24 h-24 text-slate-800 mx-auto mb-10 animate-pulse" />
                   <h3 className="text-4xl font-black text-white tracking-tighter mb-4 uppercase italic">Zero Matches Found</h3>
                   <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] italic">The algorithm failed to identify compatible nodes for this current signature.</p>
                   <button 
                       onClick={() => { setSearchTerm(''); setFilterSkill('All'); setView('all'); }}
                       className="mt-12 px-12 py-5 bg-white text-black rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] hover:bg-campus-primary hover:text-white transition-all duration-500 shadow-2xl italic"
                   >
                       Reset Signal Feed
                   </button>
                </motion.div>
            )}

            {/* Create Post Modal */}
            <AnimatePresence>
                {showCreateModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-[40px]">
                        <GlassCard 
                            hover={false}
                            className="w-full max-w-2xl overflow-hidden shadow-[0_0_150px_rgba(0,0,0,0.9)] rounded-[4rem] relative p-0"
                        >
                            <div className="p-12 border-b border-white/5 flex items-center justify-between bg-white/[0.03] relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-campus-primary/20 to-transparent blur-[6rem]" />
                                <div className="relative z-10 flex items-center gap-6">
                                    <div className="w-16 h-16 bg-campus-primary/20 rounded-2xl flex items-center justify-center text-campus-primary border border-campus-primary/30">
                                        <Plus size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Initialize</h2>
                                        <p className="text-campus-primary font-black uppercase text-[10px] tracking-[0.4em] mt-1 italic">New Listing Protocol 2.1</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowCreateModal(false)} className="relative z-10 p-4 bg-white/5 hover:bg-rose-500/20 hover:text-rose-400 rounded-2xl text-text-secondary transition-all group active:scale-90 font-bold">
                                    <X className="w-8 h-8 group-hover:rotate-90 transition-transform duration-500" />
                                </button>
                            </div>

                            <form className="p-12 space-y-10 max-h-[75vh] overflow-y-auto custom-scrollbar" onSubmit={async (e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const token = localStorage.getItem('token');
                                const newPostData = {
                                    teamName: formData.get('teamName'),
                                    hackathonName: formData.get('hackathonName'),
                                    rolesNeeded: formData.get('rolesNeeded').split(',').map(r => r.trim()),
                                    experienceLevel: formData.get('experienceLevel'),
                                    description: formData.get('description'),
                                    contactInfo: authUser?.email || "user@example.com"
                                };
                                try {
                                    const res = await axios.post('http://localhost:5000/api/teamposts', newPostData, {
                                        headers: { 'x-auth-token': token }
                                    });
                                    setPosts([res.data, ...posts]);
                                    setShowCreateModal(false);
                                } catch (err) {
                                    console.error('Post creation failed:', err);
                                    alert('Failed to deploy request');
                                }
                            }}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 ml-4 italic flex items-center gap-2">
                                            <Activity size={12} className="text-campus-primary" /> Team Signature
                                        </label>
                                        <input required name="teamName" className="bg-black/60 border border-white/5 px-8 py-5 rounded-2xl w-full text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-700 shadow-inner" placeholder="e.g. Pixel Pioneers" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 ml-4 italic flex items-center gap-2">
                                            <Zap className="w-3 h-3 text-campus-primary" /> Mission Target
                                        </label>
                                        <input required name="hackathonName" className="bg-black/60 border border-white/5 px-8 py-5 rounded-2xl w-full text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-700 shadow-inner" placeholder="e.g. HackCampus 2024" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 ml-4 italic flex items-center gap-2">
                                            <Code size={12} className="text-campus-secondary" /> Required Specialties
                                        </label>
                                        <input required name="rolesNeeded" className="bg-black/60 border border-white/5 px-8 py-5 rounded-2xl w-full text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-700 shadow-inner" placeholder="e.g. Frontend, ML, UI" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 ml-4 italic flex items-center gap-2">
                                            <Brain size={12} className="text-amber-500" /> Tier Level
                                        </label>
                                        <div className="relative">
                                            <select name="experienceLevel" className="bg-black/60 border border-white/5 px-8 py-5 rounded-2xl w-full text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-black uppercase tracking-widest appearance-none cursor-pointer shadow-inner pr-12">
                                                <option value="beginner" className="bg-slate-900">Beginner Node</option>
                                                <option value="intermediate" className="bg-slate-900">Intermediate Node</option>
                                                <option value="advanced" className="bg-slate-900">Advanced Node</option>
                                                <option value="professional" className="bg-slate-900">Professional Node</option>
                                            </select>
                                            <Zap size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-700 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 ml-4 italic flex items-center gap-2">
                                        <ShieldCheck size={12} className="text-emerald-500" /> Mission Briefing
                                    </label>
                                    <textarea required name="description" rows="5" className="bg-black/60 border border-white/5 px-8 py-6 rounded-[2.5rem] w-full text-white text-base outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-700 shadow-inner resize-none italic" placeholder="Describe your team mission and technical requirements..."></textarea>
                                </div>

                                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row gap-6">
                                    <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-6 bg-white/5 text-text-secondary font-black rounded-2xl hover:bg-white/10 hover:text-white transition-all uppercase tracking-[0.4em] text-[10px] italic font-bold">Abort Sequence</button>
                                    <PrimaryButton type="submit" className="flex-[2] py-6 text-[10px]">Authorize Deployment</PrimaryButton>
                                </div>
                            </form>
                        </GlassCard>
                    </div>
                )}
            </AnimatePresence>
            
            {/* Background elements */}
            <div className="fixed top-1/3 left-0 w-[500px] h-[500px] bg-campus-primary/5 rounded-full blur-[150px] -translate-x-1/2 pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-campus-secondary/5 rounded-full blur-[150px] translate-x-1/4 pointer-events-none" />
        </div>
    );
};

export default TeamFinderPage;
