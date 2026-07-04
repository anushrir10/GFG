import { Mail, Linkedin, MessageSquare, Send, Phone, MapPin, Github, User, ChevronRight, Globe, Zap, Sparkles } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import PrimaryButton from '../components/UI/PrimaryButton';

const DiscordIcon = (props) => (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10a8 8 0 1 0-16 0" /><path d="M12 10a2 2 0 0 0-2 2" /><path d="M14 10a2 2 0 0 1 2 2" /><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
);

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Reset form or handle submission
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    const socialLinks = [
        { icon: Linkedin, name: "LinkedIn", link: "#", color: "hover:text-blue-500 hover:bg-blue-500/10" },
        { icon: DiscordIcon, name: "Discord", link: "#", color: "hover:text-indigo-500 hover:bg-indigo-500/10" },
        { icon: MessageSquare, name: "WhatsApp", link: "#", color: "hover:text-emerald-500 hover:bg-emerald-500/10" },
        { icon: Github, name: "GitHub", link: "#", color: "hover:text-white hover:bg-white/10" }
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-20 pb-40 px-4 relative">
            <div className="flex flex-col items-center text-center space-y-6 pt-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl flex items-center justify-center shadow-xl shadow-campus-primary/20"
                >
                    <MessageSquare className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        Link <span className="gradient-text italic">Establishment</span>
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto mt-4 font-black uppercase text-[10px] tracking-[0.4em] italic leading-relaxed">
                        Establishing direct uplink protocols. Deploy your inquiries to the CampusOS central processing unit.
                    </p>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
                {/* Contact Information */}
                <div className="space-y-10 flex flex-col h-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <GlassCard 
                            className="p-10 space-y-6 rounded-[3rem]"
                        >
                            <Mail className="text-campus-primary w-12 h-12 mb-2" />
                            <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">General <span className="text-campus-primary italic">Uplink</span></h3>
                            <p className="text-text-secondary text-xs font-medium italic leading-relaxed">Direct communication node for membership and general intelligence.</p>
                            <a href="mailto:gfghub@campus.edu" className="inline-flex items-center gap-2 text-white font-black uppercase text-[10px] tracking-widest hover:text-campus-primary transition-colors pt-2">gfghub@campus.edu <ChevronRight size={14} /></a>
                        </GlassCard>

                        <GlassCard 
                            className="p-10 space-y-6 rounded-[3rem]"
                        >
                            <User className="text-campus-secondary w-12 h-12 mb-2" />
                            <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">Faculty <span className="text-campus-secondary italic">Access</span></h3>
                            <p className="text-text-secondary text-xs font-medium italic leading-relaxed">Privileged access node for administrative and institutional coordination.</p>
                            <a href="mailto:faculty@campus.edu" className="inline-flex items-center gap-2 text-white font-black uppercase text-[10px] tracking-widest hover:text-campus-secondary transition-colors pt-2">faculty@campus.edu <ChevronRight size={14} /></a>
                        </GlassCard>
                    </div>

                    <GlassCard className="p-10 space-y-8 rounded-[3.5rem] flex-1">
                        <div className="flex items-center gap-4">
                            <Zap className="text-campus-accent animate-pulse" size={24} />
                            <h3 className="text-2xl font-black text-white tracking-tighter uppercase leading-tight">
                                Social <span className="text-campus-accent italic">Frequency</span>
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.link}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`w-16 h-16 bg-white/5 rounded-[1.25rem] flex items-center justify-center transition-all border border-white/10 ${social.color} hover:border-white/20 shadow-xl group`}
                                    title={social.name}
                                >
                                    <social.icon size={28} className="transition-transform group-hover:scale-110" />
                                </motion.a>
                            ))}
                        </div>
                        <div className="pt-8 border-t border-white/5 flex items-center gap-8">
                            <div className="w-20 h-20 bg-rose-500/10 rounded-3xl flex items-center justify-center text-rose-500 shrink-0 border border-rose-500/10 shadow-lg">
                                <MapPin size={32} />
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-white tracking-tighter uppercase">Physical <span className="text-rose-500 italic">Node</span></h4>
                                <p className="text-text-secondary text-xs font-medium italic leading-relaxed mt-1 line-clamp-2">CampusOS Hub, Neural Computing Lab, Block D, Sector 7G.</p>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Query Form */}
                <GlassCard 
                    className="p-10 md:p-16 relative overflow-hidden rounded-[4rem] group"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-campus-primary/10 blur-[100px] -mr-32 -mt-32 pointer-events-none group-hover:bg-campus-primary/20 transition-all duration-1000" />
                    
                    {submitted ? (
                        <div className="space-y-8 py-20 text-center relative z-10 h-full flex flex-col justify-center">
                            <motion.div 
                                initial={{ scale: 0, rotate: -45 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="w-24 h-24 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-3xl flex items-center justify-center mx-auto text-white shadow-2xl"
                            >
                                <Send size={40} />
                            </motion.div>
                            <div className="space-y-4">
                                <h3 className="text-4xl font-black text-white tracking-tighter uppercase italic">Signal <span className="gradient-text">Relayed</span></h3>
                                <p className="text-text-secondary text-lg font-medium italic max-w-sm mx-auto">"Transmission successful. Our cognitive units will respond within 24 hours."</p>
                            </div>
                            <button 
                                onClick={() => setSubmitted(false)}
                                className="mt-10 px-10 py-5 bg-white/5 border border-white/10 rounded-3xl text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-xl active:scale-95 font-bold"
                            >
                                New Transmission
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-10 relative z-10 h-full flex flex-col justify-between">
                            <div className="space-y-4">
                                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">Deploy <span className="gradient-text">Message</span></h3>
                                <p className="text-text-secondary text-[10px] font-black tracking-[0.3em] uppercase">Phase 1: Input Intelligence</p>
                            </div>
                            
                            <div className="space-y-8 flex-1">
                                <div className="space-y-3 group/field">
                                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-text-secondary group-focus-within/field:text-campus-primary transition-colors">Neural Signature (Name)</label>
                                    <input 
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        placeholder="e.g. USER_01"
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl p-6 text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-800 shadow-inner group-focus-within/field:bg-black/60"
                                    />
                                </div>

                                <div className="space-y-3 group/field">
                                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-text-secondary group-focus-within/field:text-campus-primary transition-colors">Uplink Address (Email)</label>
                                    <input 
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        placeholder="node@protocol.com"
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl p-6 text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-800 shadow-inner group-focus-within/field:bg-black/60"
                                    />
                                </div>

                                <div className="space-y-3 group/field">
                                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-text-secondary group-focus-within/field:text-campus-primary transition-colors">Intelligence Data (Query)</label>
                                    <textarea 
                                        required
                                        rows={6}
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        placeholder="How can we help establish your presence?"
                                        className="w-full bg-black/40 border border-white/5 rounded-3xl p-6 text-white text-sm outline-none focus:border-campus-primary/50 transition-all font-medium placeholder:text-slate-800 shadow-inner resize-none group-focus-within/field:bg-black/60"
                                    />
                                </div>
                            </div>

                            <PrimaryButton type="submit" className="w-full py-6 text-[11px]">
                                Transmit Protocol <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
                            </PrimaryButton>
                        </form>
                    )}
                </GlassCard>
            </div>
        </div>
    );
};

export default Contact;
