import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, MessageSquare, Send, Phone, MapPin, Github } from 'lucide-react';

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

    const contactInfo = [
        {
            icon: Mail,
            label: "Club Email",
            value: "gfgclub.campus@university.edu",
            link: "mailto:gfgclub.campus@university.edu",
            color: "text-gfg-primary"
        },
        {
            icon: User,
            label: "Faculty Coordinator",
            value: "coordinator@university.edu",
            link: "mailto:coordinator@university.edu",
            color: "text-blue-400"
        },
        {
            icon: Phone,
            label: "Technical Support",
            value: "+91 98765 43210",
            link: "tel:+919876543210",
            color: "text-emerald-400"
        }
    ];

    const socialLinks = [
        { icon: Linkedin, name: "LinkedIn", link: "#", color: "hover:text-blue-600" },
        { icon: DiscordIcon, name: "Discord", link: "#", color: "hover:text-indigo-500" },
        { icon: MessageSquare, name: "WhatsApp", link: "#", color: "hover:text-green-500" },
        { icon: Github, name: "GitHub", link: "#", color: "hover:text-white" }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
            <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-black text-white">Get in <span className="gradient-green">Touch</span></h1>
                <p className="text-gfg-text-muted max-w-2xl mx-auto">Have questions? We're here to help. Reach out to us through any of the channels below or send us a message directly.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Contact Information */}
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-8 space-y-4 border-white/5 shadow-lg group hover:border-gfg-primary/30 transition-all"
                        >
                            <Mail className="text-gfg-primary w-10 h-10 mb-2" />
                            <h3 className="text-xl font-bold text-white">Email Us</h3>
                            <p className="text-sm text-gfg-text-muted leading-relaxed">For general inquiries and membership details.</p>
                            <a href="mailto:gfghub@campus.edu" className="block text-white font-bold hover:text-gfg-primary transition-colors">gfghub@campus.edu</a>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-8 space-y-4 border-white/5 shadow-lg group hover:border-blue-400/30 transition-all"
                        >
                            <MessageSquare className="text-blue-400 w-10 h-10 mb-2" />
                            <h3 className="text-xl font-bold text-white">Faculty Support</h3>
                            <p className="text-sm text-gfg-text-muted leading-relaxed">Direct contact for faculty coordination.</p>
                            <a href="mailto:faculty@campus.edu" className="block text-white font-bold hover:text-blue-400 transition-colors">faculty@campus.edu</a>
                        </motion.div>
                    </div>

                    <div className="glass-card p-8 space-y-6 border-white/5">
                        <h3 className="text-xl font-bold text-white flex items-center gap-3">
                            Connect with our Community
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.link}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center transition-all border border-white/10 ${social.color} hover:bg-white/10 hover:border-white/20`}
                                    title={social.name}
                                >
                                    <social.icon size={24} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 flex items-center gap-6 border-white/5">
                        <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-500 shrink-0">
                            <MapPin size={32} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white">Campus Location</h4>
                            <p className="text-gfg-text-muted text-sm leading-relaxed">GeeksforGeeks Hub, CS Innovation Center, Block D, 3rd Floor.</p>
                        </div>
                    </div>
                </div>

                {/* Query Form */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8 md:p-10 border-gfg-primary/20 shadow-2xl relative overflow-hidden"
                >
                    {submitted ? (
                        <div className="space-y-6 py-10 text-center">
                            <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-20 h-20 bg-gfg-primary/20 rounded-full flex items-center justify-center mx-auto text-gfg-primary"
                            >
                                <Send size={32} />
                            </motion.div>
                            <h3 className="text-3xl font-black text-white">Message Sent!</h3>
                            <p className="text-gfg-text-muted text-lg">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                            <button 
                                onClick={() => setSubmitted(false)}
                                className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold hover:bg-white/10 transition-all"
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <h3 className="text-2xl font-black text-white mb-8">Send us a <span className="gradient-green">Message</span></h3>
                            
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Your Name</label>
                                <input 
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="e.g. Rahul Sharma"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Email Address</label>
                                <input 
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    placeholder="e.g. rahul@example.com"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Your Query</label>
                                <textarea 
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    placeholder="How can we help you today?"
                                    className="input-premium resize-none"
                                />
                            </div>

                            <button type="submit" className="btn-premium w-full py-4 flex items-center justify-center gap-3 text-sm font-black uppercase tracking-[0.2em]">
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

// Simple User icon for contactInfo if needed, using Mail as placeholder in my component but better to use real icons
const User = (props) => (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
);

export default Contact;
