import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Info, Sparkles, Star, Plus, ChevronRight, Clock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const EventsPage = () => {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/events');
                setEvents(res.data);
            } catch (err) {
                console.error('Failed to fetch events:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const handleRegister = (id) => {
        navigate(`/dashboard/events/register/${id}`);
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                    <Loader2 size={40} className="text-gfg-primary" />
                </motion.div>
                <p className="text-gfg-text-muted font-bold animate-pulse tracking-widest uppercase text-xs">Loading Missions...</p>
            </div>
        );
    }

    if (events.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10">
                    <Calendar size={40} className="text-zinc-600" />
                </div>
                <div>
                    <h2 className="text-2xl font-black text-white">No Upcoming Events</h2>
                    <p className="text-gfg-text-muted max-w-xs mx-auto mt-2">Check back later for new workshops and competitions.</p>
                </div>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-premium flex items-center gap-2"
                >
                    <Plus size={18} /> Proposed Idea
                </motion.button>
            </div>
        );
    }

    // Sort events by nearest upcoming date first
    const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
    const recommended = sortedEvents[0]; 

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
            >
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gfg-primary/10 rounded-2xl flex items-center justify-center border border-gfg-primary/20">
                            <Calendar className="w-6 h-6 text-gfg-primary" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tight">
                                Campus <span className="gradient-green">Events</span>
                            </h1>
                            <p className="text-gfg-text-muted mt-1 font-medium italic">Join elite workshops and hackathons.</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Recommended Section */}
            {recommended && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative glass-card border-gfg-primary/20 bg-gradient-to-br from-gfg-primary/10 to-transparent p-10 md:p-12 rounded-[2.5rem] overflow-hidden group shadow-2xl shadow-gfg-primary/5"
                >
                    <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-6 text-center lg:text-left">
                            <div className="flex items-center justify-center lg:justify-start gap-4 mb-2">
                                <span className="px-4 py-1.5 bg-gfg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-gfg-primary/30">
                                    Priority Invite
                                </span>
                                <div className="flex items-center gap-2 text-gfg-primary text-[10px] font-black uppercase tracking-[0.2em]">
                                    <Sparkles className="w-4 h-4" /> Recommended
                                </div>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">{recommended.title}</h2>
                            <p className="text-gfg-text-muted text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                                {recommended.description}
                            </p>
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm font-bold tracking-wide">
                                <div className="flex items-center gap-3 text-zinc-400 group-hover:text-white transition-colors">
                                    <MapPin className="w-5 h-5 text-rose-500" /> {recommended.location}
                                </div>
                                <div className="flex items-center gap-3 text-zinc-400 group-hover:text-white transition-colors">
                                    <Users className="w-5 h-5 text-sky-500" /> {recommended.registrations?.length || 0} Members
                                </div>
                            </div>
                        </div>
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleRegister(recommended._id)}
                            className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-gfg-primary hover:text-white transition-all shadow-2xl"
                        >
                            Secure Your Spot
                        </motion.button>
                    </div>
                </motion.div>
            )}

            {/* All Events Grid */}
            <div className="space-y-10">
                <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                    Upcoming <span className="gradient-green">Explorations</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sortedEvents.map((event, idx) => {
                        return (
                            <motion.div 
                                key={event._id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="group relative glass-card glass-card-hover p-8 md:p-10 flex flex-col hover:border-gfg-primary/30"
                            >
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="text-[10px] px-2 py-1 bg-gfg-primary/10 text-gfg-primary border border-gfg-primary/20 rounded font-black uppercase tracking-widest">
                                            Workshop
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-black text-white mb-4 group-hover:text-gfg-primary transition-colors leading-tight">{event.title}</h3>
                                    
                                    <p className="text-gfg-text-muted text-sm mb-8 line-clamp-3 leading-relaxed font-medium">
                                        {event.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 mb-10 border-t border-white/5 pt-6">
                                        <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                                            <Calendar className="w-4 h-4 text-gfg-primary mr-2" />
                                            <span>{new Date(event.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors col-span-2">
                                            <MapPin className="w-4 h-4 text-rose-500 mr-2" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <motion.button 
                                    onClick={() => handleRegister(event._id)}
                                    className="w-full flex items-center justify-between p-4 btn-premium font-black text-xs uppercase tracking-widest group/btn"
                                >
                                    <span>Register Now</span>
                                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </motion.button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default EventsPage;
