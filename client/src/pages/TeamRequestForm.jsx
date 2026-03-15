import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Send, ArrowLeft, CheckCircle, Github, Briefcase, Code, Star, Award, Zap } from 'lucide-react';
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
            // Role matching logic simulation
            const teamRoles = ["Frontend Developer", "Backend Developer", "ML", "Design", "UI/UX Designer", "Fullstack Developer"];
            const isMatch = teamRoles.some(r => r.toLowerCase().includes(formData.role.toLowerCase()));

            if (isMatch) {
                alert("Request Accepted. You are a good fit for this team.");
                setSubmitted(true);
            } else {
                alert("Request Rejected. Your role does not match the team requirement.");
            }
        }
    };

    if (submitted) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-12 text-center space-y-6 max-w-md border-gfg-primary/30"
                >
                    <div className="w-20 h-20 bg-gfg-primary/20 rounded-full flex items-center justify-center mx-auto text-gfg-primary shadow-[0_0_30px_rgba(0,166,81,0.2)]">
                        <CheckCircle size={48} />
                    </div>
                    <h2 className="text-3xl font-black text-white">Request Sent!</h2>
                    <p className="text-gfg-text-muted text-lg">
                        Your request to join the team has been submitted successfully. The team leader will review your profile soon.
                    </p>
                    <button 
                        onClick={() => navigate('/dashboard/teams')}
                        className="btn-premium w-full mt-4"
                    >
                        Back to Team Finder
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto pb-20 px-4">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center text-gfg-text-muted hover:text-white mb-8 transition-colors group"
            >
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Team Finder
            </button>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 md:p-12 border-gfg-primary/20 relative"
            >
                <div className="mb-10 text-center space-y-3">
                    <h1 className="text-3xl md:text-4xl font-black text-white">
                        Team <span className="gradient-green">Request</span> Form
                    </h1>
                    <p className="text-gfg-text-muted font-medium">Elevate your application with your specific skills and experience.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         {/* Role */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                                <Briefcase size={14} className="text-gfg-primary" /> Role in Team *
                            </label>
                            <input 
                                required
                                type="text"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className={`input-premium ${errors.role ? 'border-red-500/50' : ''}`}
                                placeholder="e.g. Lead Frontend"
                            />
                            {errors.role && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.role}</p>}
                        </div>

                         {/* Experience */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                                <Zap size={14} className="text-gfg-primary" /> Experience Level
                            </label>
                            <select 
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                className="input-premium appearance-none"
                            >
                                <option value="Beginner">Beginner (0-1 Year)</option>
                                <option value="Intermediate">Intermediate (1-3 Years)</option>
                                <option value="Advanced">Advanced (3-5 Years)</option>
                                <option value="Professional">Professional (5+ Years)</option>
                            </select>
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                            <Code size={14} className="text-gfg-primary" /> Technical Skills *
                        </label>
                        <textarea 
                            required
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            rows="3"
                            className={`input-premium resize-none ${errors.skills ? 'border-red-500/50' : ''}`}
                            placeholder="e.g. React.js, Node.js, MongoDB, Figma, Python..."
                        />
                        {errors.skills && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.skills}</p>}
                    </div>

                    {/* GitHub Link */}
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                            <Github size={14} className="text-gfg-primary" /> GitHub Profile (Optional)
                        </label>
                        <input 
                            type="url"
                            name="githubLink"
                            value={formData.githubLink}
                            onChange={handleChange}
                            className="input-premium"
                            placeholder="https://github.com/yourusername"
                        />
                    </div>

                    <div className="pt-8 border-t border-white/5">
                        <button 
                            type="submit"
                            className="btn-premium w-full py-4 text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                        >
                            <Send className="w-5 h-5" />
                            Submit Request
                        </button>
                    </div>
                </form>

                {/* Background Decoration */}
                <Star className="absolute -top-10 -left-10 w-32 h-32 text-gfg-primary/5 -rotate-12 pointer-events-none" />
            </motion.div>
        </div>
    );
};

export default TeamRequestForm;
