import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Send, ArrowLeft, CheckCircle, Github, Briefcase, Code, Star, Award, Zap, Sparkles, Target, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TeamRequestForm = () => {
    const navigate = useNavigate();
    const { teamId } = useParams();
    const [submitted, setSubmitted] = useState(false);

    const [formData, setFormData] = useState({
        role: '',
        skills: '',
        experience: 'Beginner',
        githubLink: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.role.trim()) newErrors.role = 'Role is required';
        if (!formData.skills.trim()) newErrors.skills = 'Skills are required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            const teamRoles = ["Frontend Developer", "Backend Developer", "ML", "Design", "UI/UX Designer", "Fullstack Developer"];
            const isMatch = teamRoles.some(r => r.toLowerCase().includes(formData.role.toLowerCase()));

            if (isMatch) {
                setSubmitted(true);
            } else {
                alert("Protocol Mismatch: Your specified role does not align with current team requirements.");
            }
        }
    };

    if (submitted) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-4 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-campus-primary/10 rounded-full blur-[120px] pointer-events-none" />
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="glass-card p-16 text-center space-y-8 max-w-xl border-white/5 bg-black/40 rounded-[4rem] shadow-2xl relative z-10"
                >
                    <div className="w-24 h-24 bg-campus-primary/20 rounded-[2rem] flex items-center justify-center mx-auto text-campus-primary shadow-[0_0_50px_rgba(99,102,241,0.3)] border border-campus-primary/30">
                        <CheckCircle size={48} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Signal <span className="gradient-text italic">Transmitted</span></h2>
                        <p className="text-slate-500 text-lg font-medium italic mt-4 leading-relaxed">
                            Your synchronization request has been dispatched to the central hub. The team lead will authenticate your profile shortly.
                        </p>
                    </div>
                    <button 
                        onClick={() => navigate('/dashboard/teams')}
                        className="w-full py-6 bg-white text-black rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-campus-primary hover:text-white transition-all shadow-2xl active:scale-95"
                    >
                        Return to Team Finder
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto pb-32 px-4 relative">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center text-slate-500 hover:text-white mb-12 transition-all group font-black uppercase tracking-[0.3em] text-[10px]"
            >
                <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-2 transition-transform" />
                Abort Synchrony
            </button>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 md:p-16 border-white/5 bg-black/40 rounded-[4rem] shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Target size={120} className="text-white" />
                </div>

                <div className="mb-16 text-center space-y-4">
                    <span className="px-6 py-2 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-campus-primary">Request Protocol</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-[0.9] pt-4">
                        Team <span className="gradient-text italic">Join</span> Synchrony
                    </h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] italic">Elevate your application with technical metrics and role specifications.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                         {/* Role */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                                <Briefcase size={16} className="text-campus-primary" /> Intended Role
                            </label>
                            <input 
                                required
                                type="text"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className={`w-full bg-white/5 border ${errors.role ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold group hover:bg-white/[0.08]`}
                                placeholder="e.g. Lead Frontend Architect"
                            />
                            {errors.role && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest pl-2">{errors.role}</p>}
                        </div>

                         {/* Experience */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                                <Zap size={16} className="text-campus-secondary" /> Seniority Tier
                            </label>
                            <div className="relative">
                                <select 
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white outline-none focus:border-campus-primary/50 transition-all font-bold appearance-none cursor-pointer hover:bg-white/[0.08]"
                                >
                                    <option value="Beginner" className="bg-campus-bg-darker">Initiate (0-1 Year)</option>
                                    <option value="Intermediate" className="bg-campus-bg-darker">Specialist (1-3 Years)</option>
                                    <option value="Advanced" className="bg-campus-bg-darker">Architect (3-5 Years)</option>
                                    <option value="Professional" className="bg-campus-bg-darker">Sentinel (5+ Years)</option>
                                </select>
                                <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 rotate-90 pointer-events-none" size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                            <Code size={16} className="text-sky-500" /> Technical Stack
                        </label>
                        <textarea 
                            required
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            rows="4"
                            className={`w-full bg-white/5 border ${errors.skills ? 'border-rose-500/50' : 'border-white/10'} rounded-[2.5rem] py-6 px-8 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold resize-none hover:bg-white/[0.08]`}
                            placeholder="e.g. React Engine, Node Core, Neural MongoDB, Figma, Python Logic..."
                        />
                        {errors.skills && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest pl-2">{errors.skills}</p>}
                    </div>

                    {/* GitHub Link */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                            <Github size={16} className="text-white" /> Repository Link Overlay
                        </label>
                        <input 
                            type="url"
                            name="githubLink"
                            value={formData.githubLink}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold hover:bg-white/[0.08]"
                            placeholder="https://github.com/kernel_architect"
                        />
                    </div>

                    <div className="pt-12 border-t border-white/5">
                        <button 
                            type="submit"
                            className="w-full py-6 bg-white text-black rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-campus-primary hover:text-white transition-all shadow-2xl shadow-black/50 active:scale-95 group"
                        >
                            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            Dispatch Request
                        </button>
                    </div>
                </form>

                {/* Decorations */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-campus-primary/5 rounded-full blur-[80px] pointer-events-none" />
            </motion.div>
        </div>
    );
};

export default TeamRequestForm;
