import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Book, GraduationCap, Mail, Phone, Code, BarChart, CheckCircle, AlertCircle, ArrowLeft, Send, Activity, Zap, ShieldCheck, Sparkles, Target, Cpu } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const EventRegistration = () => {
    const { user: authUser } = useAuth();
    const { eventId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        department: '',
        yearOfStudy: '',
        email: '',
        phoneNumber: '+91 ',
        languages: '',
        experienceLevel: 'Beginner'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^\+91\s?[6-9]\d{9}$/;
        return phoneRegex.test(phone);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.phoneNumber.trim() !== '+91' && formData.phoneNumber.trim() !== '' && !validatePhone(formData.phoneNumber)) {
            setError('Protocol Mismatch: Please enter a valid Indian phone number starting with +91.');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            
        if (!authUser) {
            setError('Unauthorized: Please log in to synchronize with this event.');
            setLoading(false);
            return;
        }

        const response = await axios.post(`http://localhost:5000/api/events/${eventId}/register`, {
            event_id: eventId,
            user_id: authUser._id || authUser.id,
            year_of_study: formData.yearOfStudy,
            phone_number: formData.phoneNumber.trim() === '+91' ? '' : formData.phoneNumber
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
            // Success logic remains unchanged but UI feedback could be enhanced via navigation
            navigate(`/registration-success/${eventId}`, { 
                state: { 
                    registration: response.data.registration,
                    event: response.data.event
                }
            });
        } else {
            setError(response.data.message || 'Transmission Failed: Registration sync could not be completed.');
        }
        } catch (err) {
            console.error('[REGISTRATION_ERROR]', err);
            setError(err.response?.data?.message || 'Signal Error: Critical failure during registration transmission.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-40 px-4 relative">
             <button 
                onClick={() => navigate(-1)}
                className="flex items-center text-slate-500 hover:text-white mb-12 transition-all group font-black uppercase tracking-[0.3em] text-[10px]"
            >
                <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-2 transition-transform" />
                Abort Uplink
            </button>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 md:p-16 border-white/5 bg-black/40 rounded-[4rem] shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Activity size={120} className="text-white" />
                </div>

                <div className="mb-16">
                    <span className="px-6 py-2 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-campus-primary">Event Access Protocol</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-[0.9] pt-6">
                        Mission <span className="gradient-text italic">Entry</span>
                    </h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] italic mt-4">Secure your slot in the upcoming neural sync operation.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-4 italic"
                        >
                            <AlertCircle size={20} />
                            {error}
                        </motion.div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Full Name */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                                <User size={16} className="text-campus-primary" /> Operator Alias
                            </label>
                            <input 
                                required
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Full legal name"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold group hover:bg-white/[0.08]"
                            />
                        </div>

                        {/* Department */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                                <Book size={16} className="text-campus-secondary" /> Sector of Study
                            </label>
                            <input 
                                required
                                type="text"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="e.g. Neural Computation"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold group hover:bg-white/[0.08]"
                            />
                        </div>

                        {/* Year of Study */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                                <GraduationCap size={16} className="text-sky-500" /> Academic Iteration
                            </label>
                            <select 
                                required
                                name="yearOfStudy"
                                value={formData.yearOfStudy}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white outline-none focus:border-campus-primary/50 transition-all font-bold appearance-none cursor-pointer hover:bg-white/[0.08]"
                            >
                                <option value="" disabled className="bg-campus-bg-darker text-slate-700">Select Iteration</option>
                                <option value="1st Year" className="bg-campus-bg-darker">Iteration 01 (Freshman)</option>
                                <option value="2nd Year" className="bg-campus-bg-darker">Iteration 02 (Sophomore)</option>
                                <option value="3rd Year" className="bg-campus-bg-darker">Iteration 03 (Junior)</option>
                                <option value="4th Year" className="bg-campus-bg-darker">Iteration 04 (Senior)</option>
                                <option value="Other" className="bg-campus-bg-darker">Extended Protocol</option>
                            </select>
                        </div>

                        {/* Phone Number */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                                <Phone size={16} className="text-amber-500" /> Secure Line
                            </label>
                            <input 
                                required
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                placeholder="+91 0000 0000 00"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold group hover:bg-white/[0.08]"
                            />
                        </div>
                    </div>

                    {/* Email - Full Width */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                            <Mail size={16} className="text-campus-primary" /> Signal Address
                        </label>
                        <input 
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="institutional@node.edu"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold group hover:bg-white/[0.08]"
                        />
                    </div>

                    {/* Programming Languages */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                            <Code size={16} className="text-campus-primary" /> Technical Dialects Known
                        </label>
                        <input 
                            required
                            type="text"
                            name="languages"
                            value={formData.languages}
                            onChange={handleChange}
                            placeholder="e.g. C++ Logic, React Engine, Python Core"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white placeholder:text-slate-700 outline-none focus:border-campus-primary/50 transition-all font-bold group hover:bg-white/[0.08]"
                        />
                    </div>

                    {/* Experience Level */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3 ml-2">
                            <BarChart size={16} className="text-campus-primary" /> Seniority Tier
                        </label>
                        <div className="grid grid-cols-3 gap-6">
                            {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                                <button
                                    key={level}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level }))}
                                    className={`py-5 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                                        formData.experienceLevel === level 
                                        ? 'bg-campus-primary border-campus-primary text-white shadow-xl shadow-campus-primary/20 scale-[1.02]' 
                                        : 'bg-white/5 border-white/10 text-slate-500 hover:bg-white/10'
                                    }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-12 border-t border-white/5">
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full py-6 bg-white text-black rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-campus-primary hover:text-white transition-all shadow-2xl shadow-black/50 active:scale-95 group"
                        >
                            {loading ? (
                                 <motion.div 
                                 animate={{ rotate: 360 }}
                                 transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                 className="w-5 h-5 border-[3px] border-campus-primary/20 border-t-campus-primary rounded-full"
                             />
                            ) : (
                                <>
                                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    Initialize Sync
                                </>
                            )}
                        </button>
                    </div>
                </form>

                {/* Decorations */}
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-campus-primary/5 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-campus-secondary/5 rounded-full blur-[100px] pointer-events-none" />
            </motion.div>

            {/* Support Info */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: <ShieldCheck className="text-campus-primary" />, title: "Secure Protocol", desc: "Enterprise-grade data encryption for all operator profiles." },
                    { icon: <Zap className="text-amber-500" />, title: "Instant Uplink", desc: "Real-time synchronization with event mission control." },
                    { icon: <Sparkles className="text-campus-secondary" />, title: "Priority Queue", desc: "Gain early access to exclusive neural resources." }
                ].map((item, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-8 bg-black/40 border-white/5 rounded-[2.5rem] flex items-start gap-5 shadow-xl hover:border-campus-primary/20 transition-all group"
                    >
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 flex-shrink-0 group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-2">{item.title}</h4>
                            <p className="text-[11px] text-slate-500 font-medium italic leading-relaxed">{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default EventRegistration;
