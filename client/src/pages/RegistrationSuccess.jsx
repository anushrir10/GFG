import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, MapPin, Download, Share2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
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
                    setError('Registration ID is missing.');
                    setLoading(false);
                }
                return;
            }

            console.log('[SUCCESS_PAGE_FETCH]', registrationId);

            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`http://localhost:5000/api/events/registrations/${registrationId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (response.data) {
                    setRegistration(response.data);
                    setEvent(response.data.event_id);
                } else {
                    console.error('[REGISTRATION_NOT_FOUND]', registrationId);
                    setError('Registration data not found.');
                }
            } catch (err) {
                console.error('[REGISTRATION_FETCH_ERROR]', err);
                setError('Registration completed, but ticket data could not be loaded.');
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
        link.download = `ticket-${registration.registration_id}.png`;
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
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Loader2 size={40} className="text-gfg-primary" />
                </motion.div>
                <p className="text-gfg-text-muted font-black uppercase tracking-widest text-xs">Authenticating Ticket...</p>
            </div>
        );
    }

    if (error || !registration || !event) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20">
                    <AlertCircle size={40} className="text-red-500" />
                </div>
                <div>
                    <h2 className="text-xl font-black text-white uppercase tracking-tight">Access Denied</h2>
                    <p className="text-gfg-text-muted text-sm mt-2 max-w-xs">{error || 'Registration completed, but ticket data could not be loaded.'}</p>
                </div>
                <button onClick={() => navigate('/dashboard/events')} className="btn-premium">Back to Explorations</button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto pb-20 px-4">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card overflow-hidden"
            >
                <div className="bg-gradient-to-r from-gfg-primary to-emerald-600 p-10 text-center text-white relative">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                    <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative z-10"
                    >
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/30">
                            <CheckCircle size={40} className="text-white" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tight mb-2">Registration Confirmed!</h1>
                        <p className="text-white/80 font-medium">You're all set for the mission. Your ticket is ready.</p>
                    </motion.div>
                </div>

                <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gfg-primary mb-2">Event Briefing</p>
                            <h2 className="text-3xl font-black text-white leading-tight">{event.title}</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-gfg-text-muted">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                    <Calendar size={20} className="text-gfg-primary" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                    <p className="text-[10px] uppercase font-black tracking-widest opacity-50">Timeline Locked</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gfg-text-muted">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                    <MapPin size={20} className="text-rose-500" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">{event.location}</p>
                                    <p className="text-[10px] uppercase font-black tracking-widest opacity-50">Base Coordinates</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-6">
                            <button onClick={addToCalendar} className="flex-1 min-w-[160px] px-6 py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all text-white">
                                <Calendar size={18} /> Add to Calendar
                            </button>
                            <button className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all text-white">
                                <Share2 size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center bg-white/[0.02] border border-white/5 rounded-3xl p-10 text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gfg-primary/5 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gfg-primary/5 rounded-full blur-3xl" />
                        
                        <div className="relative z-10 mb-8">
                            <div className="bg-white p-4 rounded-2xl shadow-2xl shadow-black/50 transform group-hover:scale-105 transition-transform duration-500">
                                <img src={registration.qr_code_data} alt="QR Code Ticket" className="w-48 h-48" />
                            </div>
                            <div className="mt-6">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gfg-text-muted">Ticket Authentication ID</p>
                                <p className="text-lg font-black text-white tracking-widest">{registration.registration_id}</p>
                            </div>
                        </div>

                        <button 
                            onClick={downloadTicket}
                            className="w-full py-4 bg-gfg-primary text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-gfg-primary/20 hover:bg-gfg-primary/80 transition-all active:scale-95"
                        >
                            <Download size={18} /> Download Ticket
                        </button>
                        <p className="mt-4 text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Digital pass valid for one entry</p>
                    </div>
                </div>

                <div className="p-8 border-t border-white/5 bg-white/[0.01] flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-gfg-text-muted font-medium">A confirmation has been dispatched to <span className="text-white font-bold">{registration.user_id?.email || 'your email'}</span>.</p>
                    <button onClick={() => navigate('/dashboard/events')} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gfg-primary hover:gap-4 transition-all">
                        Return to Explorations <ArrowRight size={16} />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default RegistrationSuccess;
