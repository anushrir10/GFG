import { Calendar, MapPin, Users, Info, Sparkles, Star, Plus, ChevronRight, Clock, Loader2, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/UI/GlassCard';
import PrimaryButton from '../components/UI/PrimaryButton';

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
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
                <motion.div 
                    animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-campus-primary/20 blur-xl rounded-full" />
                    <Loader2 size={48} className="text-campus-primary relative z-10" />
                </motion.div>
                <p className="text-slate-500 font-black animate-pulse tracking-[0.3em] uppercase text-[10px]">Synchronizing Missions...</p>
            </div>
        );
    }

    if (events.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8">
                <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center border border-white/10 backdrop-blur-3xl shadow-2xl">
                    <Calendar size={48} className="text-slate-700" />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">No Active Protocols</h2>
                    <p className="text-slate-500 max-w-xs mx-auto mt-3 font-medium text-sm leading-relaxed uppercase tracking-widest italic">The system is currently silent. Check back for new uplink opportunities.</p>
                </div>
                <PrimaryButton 
                    className="px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3"
                >
                    <Plus size={18} /> Propose Mission
                </PrimaryButton>
            </div>
        );
    }

    const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
    const recommended = sortedEvents[0]; 

    return (
        <div className="max-w-6xl mx-auto space-y-16 pb-20 px-4 md:px-0">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10"
            >
                <div>
                    <div className="flex items-center gap-6 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-3xl flex items-center justify-center shadow-lg shadow-campus-primary/20">
                            <Calendar className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-5xl font-black text-white tracking-tighter">
                                Campus <span className="gradient-text">Events</span>
                            </h1>
                            <p className="text-slate-500 mt-2 font-black italic uppercase text-[10px] tracking-[0.2em]">Deploy into high-impact builder workshops.</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Premium Recommended Section */}
            {recommended && (
                <GlassCard 
                    hover={false}
                    className="relative bg-gradient-to-br from-campus-primary/5 to-campus-secondary/5 p-12 md:p-16 rounded-[4rem] overflow-hidden group shadow-[0_40px_100px_rgba(0,0,0,0.4)]"
                >
                    {/* Background Decorative Blob */}
                    <div className="absolute top-0 right-0 w-[40%] h-[100%] bg-gradient-to-l from-campus-primary/10 to-transparent blur-3xl pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity" />

                    <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
                        <div className="flex-1 space-y-8 text-center lg:text-left">
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-2">
                                <span className="px-5 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full shadow-2xl font-bold">
                                    Priority Access
                                </span>
                                <div className="flex items-center gap-2 text-campus-secondary text-[10px] font-black uppercase tracking-[0.3em]">
                                    <Sparkles className="w-5 h-5 animate-pulse" /> Highly Recommended
                                </div>
                            </div>
                            <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter">{recommended.title}</h2>
                            <p className="text-text-secondary text-xl max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed italic">
                                "{recommended.description}"
                            </p>
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-10 text-[10px] font-black tracking-[0.2em] uppercase text-text-secondary">
                                <div className="flex items-center gap-3 group-hover:text-white transition-colors">
                                    <MapPin className="w-5 h-5 text-rose-500" /> {recommended.location}
                                </div>
                                <div className="flex items-center gap-3 group-hover:text-white transition-colors">
                                    <Users className="w-5 h-5 text-campus-secondary" /> {recommended.registrations?.length || 0} Registered Nodes
                                </div>
                                <div className="flex items-center gap-3 group-hover:text-white transition-colors">
                                    <Clock className="w-5 h-5 text-amber-500" /> {new Date(recommended.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                </div>
                            </div>
                        </div>
                        <PrimaryButton 
                            onClick={() => handleRegister(recommended._id)}
                            className="px-12 py-6 text-sm"
                        >
                            Establish Link
                        </PrimaryButton>
                    </div>
                </GlassCard>
            )}

            {/* Grid layout */}
            <div className="space-y-12">
                <div className="flex items-center gap-6">
                    <h3 className="text-3xl font-black text-white tracking-tighter flex items-center gap-4">
                        Active <span className="gradient-text uppercase">Operations</span>
                    </h3>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {sortedEvents.map((event, idx) => {
                        return (
                            <GlassCard 
                                key={event._id}
                                className="group relative p-10 flex flex-col rounded-[3rem] overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                                    <Target size={120} className="text-white" />
                                </div>

                                <div className="flex-1 relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <span className="text-[9px] px-3 py-1.5 bg-white/5 text-text-secondary border border-white/10 rounded-xl font-black uppercase tracking-widest group-hover:bg-campus-primary/20 group-hover:text-campus-primary group-hover:border-campus-primary/30 transition-all duration-300">
                                            Workshop // Node {idx + 1}
                                        </span>
                                    </div>

                                    <h3 className="text-3xl font-black text-white mb-6 group-hover:text-campus-primary transition-colors leading-[1.1] tracking-tighter uppercase">{event.title}</h3>
                                    
                                    <p className="text-text-secondary text-sm mb-10 line-clamp-3 leading-relaxed font-medium italic">
                                        {event.description}
                                    </p>

                                    <div className="space-y-4 mb-10 border-t border-white/5 pt-8">
                                        <div className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary group-hover:text-slate-300 transition-colors">
                                            <Calendar className="w-4 h-4 text-campus-primary mr-4" />
                                            <span>{new Date(event.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary group-hover:text-slate-300 transition-colors">
                                            <MapPin className="w-4 h-4 text-rose-500 mr-4" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <motion.button 
                                    onClick={() => handleRegister(event._id)}
                                    className="w-full flex items-center justify-between p-5 glass-panel font-black text-[10px] uppercase tracking-[0.2em] group/btn rounded-2xl relative z-10 hover:bg-white hover:text-black transition-all"
                                >
                                    <span>Initiate sequence</span>
                                    <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform text-campus-primary" />
                                </motion.button>
                            </GlassCard>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default EventsPage;
