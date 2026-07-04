import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Calendar, MapPin, Download, Share2, ArrowRight, Loader2, AlertCircle, Sparkles, Target, Activity, ShieldCheck, Globe, Cpu } from 'lucide-react';
import axios from 'axios';

const RegistrationSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [registration, setRegistration] = useState(location.state?.registration || null);
    const [event, setEvent] = useState(location.state?.event || null);
    const [loading, setLoading] = useState(!location.state);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRegistration = async () => {
            const params = new URLSearchParams(location.search);
            const registrationId = params.get('registrationId');

            if (!registrationId) {
                if (!registration) {
                    setError('Authorization Protocol Error: Registration ID is missing.');
                    setLoading(false);
                }
                return;
            }

            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`http://localhost:5000/api/events/registrations/${registrationId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (response.data) {
                    setRegistration(response.data);
                    setEvent(response.data.event_id);
                } else {
                    setError('Node Error: Registration data not found in the network.');
                }
            } catch (err) {
                console.error('[REGISTRATION_FETCH_ERROR]', err);
                setError('Synchronization Warning: Registration archived, but ticket data could not be retrieved.');
            } finally {
                setLoading(false);
            }
        };

        if (loading || !registration) {
            fetchRegistration();
        }
    }, [location.search, loading, registration]);

    const downloadTicket = () => {
        if (!registration?.qr_code_data) return;
        const link = document.createElement('a');
        link.href = registration.qr_code_data;
        link.download = `campus-os-ticket-${registration.registration_id}.png`;
        link.click();
    };

    const addToCalendar = () => {
        if (!event) return;
        const startDate = new Date(event.date).toISOString().replace(/-|:|\.\d+/g, '');
        const endDate = new Date(new Date(event.date).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d+/g, '');
        const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
URL:${window.location.href}
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${event.title}
DESCRIPTION:Registration ID: ${registration.registration_id}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = `${event.title}.ics`;
        link.click();
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center gap-10">
                <motion.div 
                    animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-24 h-24 border-[8px] border-campus-primary/10 border-t-campus-primary rounded-full shadow-[0_0_50px_rgba(99,102,241,0.2)]"
                />
                <div className="text-center space-y-2">
                    <p className="text-white font-black uppercase tracking-[0.4em] text-xs animate-pulse">Authenticating Uplink...</p>
                    <p className="text-slate-600 font-bold uppercase tracking-[0.2em] text-[10px]">Verifying Digital Signature</p>
                </div>
            </div>
        );
    }

    if (error || !registration || !event) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center gap-10 text-center px-4">
                <div className="w-24 h-24 bg-rose-500/10 rounded-[2rem] flex items-center justify-center border border-rose-500/20 shadow-2xl">
                    <AlertCircle size={48} className="text-rose-500" />
                </div>
                <div className="space-y-4">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Access <span className="text-rose-500 italic">Denied</span></h2>
                    <p className="text-slate-500 text-lg font-medium italic max-w-md mx-auto">{error || 'Protocol Error: Registration archived, but ticket data could not be loaded.'}</p>
                </div>
                <button 
                    onClick={() => navigate('/dashboard/events')} 
                    className="px-12 py-5 bg-white text-black rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-campus-primary hover:text-white transition-all shadow-2xl active:scale-95"
                >
                    Return to Mission Hub
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto pb-40 px-4 relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-campus-primary/5 rounded-full blur-[150px] pointer-events-none" />

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card overflow-hidden border-white/5 bg-black/40 rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] relative z-10"
            >
                <div className="bg-gradient-to-br from-campus-primary to-campus-secondary p-16 md:p-24 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
                    <motion.div 
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative z-10 space-y-8"
                    >
                        <div className="w-28 h-28 bg-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto backdrop-blur-3xl border border-white/20 shadow-2xl">
                            <CheckCircle size={56} className="text-white animate-pulse" />
                        </div>
                        <div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.8] mb-6">Uplink <span className="text-white/60">Confirmed</span></h1>
                            <p className="text-white/80 font-black uppercase tracking-[0.3em] text-xs">Mission parameters locked. Digital pass established.</p>
                        </div>
                    </motion.div>
                    
                    {/* Background Glows */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/10 rounded-full blur-[80px]" />
                </div>

                <div className="p-10 md:p-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-12">
                        <div className="space-y-4">
                            <span className="px-6 py-2 bg-campus-primary/10 border border-campus-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-campus-primary">Operation Profile</span>
                            <h2 className="text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase italic">{event.title}</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-6 p-6 glass-card bg-white/[0.02] border-white/5 rounded-3xl group hover:border-campus-primary/20 transition-all">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform shadow-xl">
                                    <Calendar size={28} className="text-campus-primary" />
                                </div>
                                <div>
                                    <p className="text-xl font-black text-white italic tracking-tight uppercase">{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                    <p className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-700 italic">Timeline locked in hub</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 p-6 glass-card bg-white/[0.02] border-white/5 rounded-3xl group hover:border-campus-secondary/20 transition-all">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform shadow-xl">
                                    <MapPin size={28} className="text-rose-500" />
                                </div>
                                <div>
                                    <p className="text-xl font-black text-white italic tracking-tight uppercase">{event.location}</p>
                                    <p className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-700 italic">Central Base Coordinates</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 pt-10">
                            <button 
                                onClick={addToCalendar} 
                                className="flex-1 px-10 py-6 bg-white/[0.03] border border-white/10 rounded-[2rem] flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white text-black hover:text-black transition-all group"
                            >
                                <Calendar size={18} className="text-campus-primary group-hover:text-black" /> Register in Timeline
                            </button>
                            <button className="w-20 h-20 glass-card bg-white/[0.03] border border-white/10 rounded-[2rem] flex items-center justify-center hover:bg-white/10 transition-all text-white shadow-xl">
                                <Share2 size={24} />
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center bg-black/40 border border-white/5 rounded-[4rem] p-12 text-center relative overflow-hidden group shadow-2xl scale-[1.05]">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-campus-primary/10 rounded-full blur-[80px] -mr-10 -mt-10" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-campus-secondary/10 rounded-full blur-[80px] -ml-10 -mb-10" />
                        
                        <div className="relative z-10 mb-12">
                            <div className="bg-white p-6 rounded-[3rem] shadow-[0_0_80px_rgba(255,255,255,0.1)] transform group-hover:rotate-2 group-hover:scale-105 transition-all duration-700">
                                <img src={registration.qr_code_data} alt="Secure QR Pass" className="w-48 h-48 sm:w-64 sm:h-64 object-contain" />
                            </div>
                            <div className="mt-10 space-y-2">
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 italic">Signature Authentication_ID</p>
                                <p className="text-2xl font-black text-campus-primary tracking-[0.1em] uppercase">{registration.registration_id}</p>
                            </div>
                        </div>

                        <button 
                            onClick={downloadTicket}
                            className="w-full py-6 bg-white text-black rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 shadow-2xl hover:bg-campus-primary hover:text-white transition-all active:scale-95 group"
                        >
                            <Download size={22} className="group-hover:translate-y-1 transition-transform" /> Sync to Local Core
                        </button>
                        <p className="mt-6 text-[9px] font-black text-slate-700 uppercase tracking-[0.3em] italic">Digital override valid for single entry</p>
                    </div>
                </div>

                <div className="p-10 md:p-16 border-t border-white/5 bg-white/[0.01] flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-campus-primary/10 rounded-xl flex items-center justify-center text-campus-primary border border-campus-primary/20">
                            <ShieldCheck size={24} />
                        </div>
                        <p className="text-sm text-slate-500 font-medium italic">Signal dispatched to <span className="text-white font-black">{registration.user_id?.email || 'authenticated address'}</span>.</p>
                    </div>
                    <button 
                        onClick={() => navigate('/dashboard/events')} 
                        className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.4em] text-white hover:text-campus-primary transition-all group"
                    >
                        Sector Explorations <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default RegistrationSuccess;
