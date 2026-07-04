import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Trophy, ExternalLink, Filter, Search, Sparkles, Zap, Cpu, Bell, Star, LayoutGrid, CheckCircle2, Globe, Server, ArrowRight, Activity } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import PrimaryButton from '../components/UI/PrimaryButton';

const CountdownTimer = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = new Date(targetDate).getTime() - new Date().getTime();
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(timer);
    }, [targetDate]);

    return (
        <div className="flex gap-4 justify-center">
            {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="flex flex-col items-center bg-black/60 border border-white/5 rounded-[2rem] p-4 min-w-[75px] shadow-2xl backdrop-blur-xl ring-1 ring-white/5">
                    <span className="text-3xl font-black text-white tracking-tighter italic">{value.toString().padStart(2, '0')}</span>
                    <span className="text-[9px] uppercase font-black tracking-[0.3em] text-slate-500 mt-2 italic">{unit}</span>
                </div>
            ))}
        </div>
    );
};

const ContestCalendar = () => {
    const [filter, setFilter] = useState('All');

    // Generating some future dates for mock contests
    const getFutureDate = (days, hours) => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        date.setHours(date.getHours() + hours);
        return date.toISOString();
    };

    const contests = [
        {
            id: 1,
            title: "Neural Incursion 145",
            platform: "GeeksforGeeks",
            startTime: getFutureDate(2, 4),
            duration: "90 Mins",
            link: "https://practice.geeksforgeeks.org/contest/gfg-weekly-coding-contest-145",
        },
        {
            id: 2,
            title: "Global Protocol 390",
            platform: "LeetCode",
            startTime: getFutureDate(3, 1),
            duration: "90 Mins",
            link: "https://leetcode.com/contest/",
        },
        {
            id: 3,
            title: "Regional Sync Round 935",
            platform: "Codeforces",
            startTime: getFutureDate(0, 12),
            duration: "120 Mins",
            link: "https://codeforces.com/contests",
        },
        {
            id: 4,
            title: "Euler Optimization+",
            platform: "HackerRank",
            startTime: getFutureDate(5, 6),
            duration: "180 Mins",
            link: "https://www.hackerrank.com/contests",
        },
        {
            id: 5,
            title: "High-Priority Hiring Protocol",
            platform: "GeeksforGeeks",
            startTime: getFutureDate(8, 0),
            duration: "150 Mins",
            link: "https://practice.geeksforgeeks.org/contest/job-a-thon-exclusive-hiring-challenge-for-maang",
        },
        {
            id: 6,
            title: "Biweekly Neural Sync 127",
            platform: "LeetCode",
            startTime: getFutureDate(1, 15),
            duration: "90 Mins",
            link: "https://leetcode.com/contest/",
        }
    ];

    const calculateTimeLeft = (targetDate) => {
        const difference = new Date(targetDate).getTime() - new Date().getTime();
        if (difference <= 0) return "Ended";

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60)) % 60;

        if (days > 0) return `${days}d ${hours}h`;
        if (hours > 0) return `${hours}h ${minutes}m`;
        return `${minutes}m`;
    };

    const filteredContests = filter === 'All'
        ? contests
        : contests.filter(c => c.platform === filter);

    return (
        <div className="max-w-7xl mx-auto pb-40 px-6 relative">
            {/* Header */}
            <div className="flex flex-col items-center text-center space-y-8 mb-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-20 h-20 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.3)] border border-white/20"
                >
                    <Calendar className="w-10 h-10 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase italic leading-[0.8]">
                        Protocol <span className="gradient-text">Scheduler</span>
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto font-black uppercase text-[10px] tracking-[0.5em] italic pt-4">
                        Synchronize with global competitive pulses. Authorize participation in upcoming high-stakes protocols.
                    </p>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-4 items-center bg-white/5 p-3 rounded-[3rem] border border-white/5 backdrop-blur-3xl shadow-2xl ring-1 ring-white/5 w-fit mx-auto mb-20"
            >
                <button
                    onClick={() => setFilter('All')}
                    className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 italic flex items-center gap-3 font-bold ${filter === 'All' ? 'bg-white text-black shadow-2xl scale-105' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                >
                    <LayoutGrid className="w-4 h-4" /> Global Feed
                </button>
                <button
                    onClick={() => setFilter('GeeksforGeeks')}
                    className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 italic flex items-center gap-3 font-bold ${filter === 'GeeksforGeeks' ? 'bg-[#2F8D46] text-white shadow-2xl scale-105' : 'text-slate-500 hover:text-[#2F8D46] hover:bg-[#2F8D46]/5'}`}
                >
                    <Star className="w-4 h-4" /> GfG Protocol
                </button>
                <button
                    onClick={() => setFilter('Codeforces')}
                    className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 italic flex items-center gap-3 font-bold ${filter === 'Codeforces' ? 'bg-blue-500 text-white shadow-2xl scale-105' : 'text-slate-500 hover:text-blue-400 hover:bg-blue-500/5'}`}
                >
                    <Cpu className="w-4 h-4" /> Codeforces
                </button>
            </motion.div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                <AnimatePresence mode="popLayout">
                    {filteredContests.map((contest, i) => {
                        return (
                            <GlassCard
                                key={contest.id}
                                className="relative flex flex-col group overflow-hidden rounded-[3.5rem] shadow-2xl p-0"
                            >
                                <div className={`h-4 ${
                                    contest.platform === 'GeeksforGeeks' ? 'bg-emerald-500' :
                                    contest.platform === 'Codeforces' ? 'bg-blue-500' :
                                    contest.platform === 'LeetCode' ? 'bg-amber-500' : 'bg-rose-500'
                                } opacity-50 group-hover:opacity-100 transition-opacity`} />
                                
                                <div className="p-10 space-y-8 flex-1 flex flex-col relative">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                                            <Globe className="w-3 h-3 text-text-secondary" />
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-secondary">{contest.platform}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all shadow-xl group/fav font-bold">
                                                <Star size={14} className="text-text-secondary group-hover/fav:text-amber-400 group-hover/fav:scale-110 transition-all" />
                                            </button>
                                            <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all shadow-xl font-bold">
                                                <Bell size={14} className="text-text-secondary" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-black text-white tracking-tighter leading-tight group-hover:text-campus-primary transition-colors uppercase italic line-clamp-2">
                                            {contest.title}
                                        </h3>
                                        <div className="flex flex-wrap gap-4 p-5 bg-black/40 rounded-[2rem] border border-white/5">
                                            <div className="flex items-center gap-3">
                                                <Calendar className="w-4 h-4 text-campus-primary" />
                                                <span className="text-[10px] font-black uppercase text-slate-300 tracking-wider">
                                                    {new Date(contest.startTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </span>
                                            </div>
                                            <div className="w-px h-4 bg-white/10" />
                                            <div className="flex items-center gap-3">
                                                <Clock className="w-4 h-4 text-campus-secondary" />
                                                <span className="text-[10px] font-black uppercase text-slate-300 tracking-wider">
                                                    {contest.duration}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-white/5 mt-auto">
                                        <div className="flex items-center justify-between mb-8">
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-text-secondary mb-1">Time to Sync</p>
                                                <p className="text-2xl font-black text-white italic tracking-tighter">
                                                    {calculateTimeLeft(contest.startTime)}
                                                </p>
                                            </div>
                                            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-campus-primary border border-white/5 group-hover:border-campus-primary/30 transition-all">
                                                <Trophy size={24} />
                                            </div>
                                        </div>
                                        
                                        <PrimaryButton 
                                            href={contest.link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="w-full py-5 text-[10px] flex justify-center items-center gap-4 rounded-2xl"
                                        >
                                            Initialize Uplink <ExternalLink size={16} />
                                        </PrimaryButton>
                                    </div>
                                    
                                    {/* Abstract background symbol */}
                                    <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:opacity-10 transition-opacity pointer-events-none">
                                        <Cpu size={180} />
                                    </div>
                                </div>
                            </GlassCard>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            {filteredContests.length === 0 && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-40 bg-black/20 rounded-[5rem] border-2 border-dashed border-white/5"
                >
                    <Activity className="w-20 h-20 text-slate-800 mx-auto mb-8 animate-pulse" />
                    <h3 className="text-4xl font-black text-white tracking-tighter mb-4 uppercase italic">Zero Active Protocols</h3>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] italic">No upcoming incursions detected for {filter} Node.</p>
                    <button 
                        onClick={() => setFilter('All')} 
                        className="mt-12 px-12 py-5 bg-white text-black rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] hover:bg-campus-primary hover:text-white transition-all duration-500 shadow-2xl italic"
                    >
                        Reset Signal Feed
                    </button>
                </motion.div>
            )}
            
            {/* Background elements */}
            <div className="fixed top-1/4 -right-40 w-[600px] h-[600px] bg-campus-primary/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="fixed bottom-1/4 -left-40 w-[600px] h-[600px] bg-campus-secondary/5 rounded-full blur-[150px] pointer-events-none" />
        </div>
    );
};

export default ContestCalendar;
