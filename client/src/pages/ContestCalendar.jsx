import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ExternalLink, Filter, Code2, Globe, LayoutTemplate, Terminal } from 'lucide-react';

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
        <div className="flex gap-2">
            {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="flex flex-col items-center bg-white/5 border border-white/10 rounded-lg p-2 min-w-[50px]">
                    <span className="text-lg font-black text-white">{value.toString().padStart(2, '0')}</span>
                    <span className="text-[9px] uppercase tracking-widest text-gfg-text-muted">{unit}</span>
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
            name: "GeeksforGeeks Weekly Coding Contest 145",
            platform: "GeeksforGeeks",
            date: getFutureDate(2, 4),
            duration: "90 Mins",
            url: "https://practice.geeksforgeeks.org/contest/gfg-weekly-coding-contest-145",
            icon: <Code2 className="w-5 h-5" />,
            color: "text-gfg-primary"
        },
        {
            id: 2,
            name: "LeetCode Weekly Contest 390",
            platform: "LeetCode",
            date: getFutureDate(3, 1),
            duration: "90 Mins",
            url: "https://leetcode.com/contest/",
            icon: <LayoutTemplate className="w-5 h-5" />,
            color: "text-amber-500"
        },
        {
            id: 3,
            name: "Codeforces Round 935 (Div. 2)",
            platform: "Codeforces",
            date: getFutureDate(0, 12),
            duration: "120 Mins",
            url: "https://codeforces.com/contests",
            icon: <Globe className="w-5 h-5" />,
            color: "text-blue-500"
        },
        {
            id: 4,
            name: "HackerRank ProjectEuler+",
            platform: "HackerRank",
            date: getFutureDate(5, 6),
            duration: "180 Mins",
            url: "https://www.hackerrank.com/contests",
            icon: <Terminal className="w-5 h-5" />,
            color: "text-emerald-500"
        },
        {
            id: 5,
            name: "GeeksforGeeks Job-A-Thon 28",
            platform: "GeeksforGeeks",
            date: getFutureDate(8, 0),
            duration: "150 Mins",
            url: "https://practice.geeksforgeeks.org/contest/job-a-thon-exclusive-hiring-challenge-for-maang",
            icon: <Code2 className="w-5 h-5" />,
            color: "text-gfg-primary"
        },
        {
            id: 6,
            name: "LeetCode Biweekly Contest 127",
            platform: "LeetCode",
            date: getFutureDate(1, 15),
            duration: "90 Mins",
            url: "https://leetcode.com/contest/",
            icon: <LayoutTemplate className="w-5 h-5" />,
            color: "text-amber-500"
        }
    ];

    const platforms = ['All', 'GeeksforGeeks', 'Codeforces', 'LeetCode', 'HackerRank'];

    const filteredContests = filter === 'All' 
        ? contests 
        : contests.filter(c => c.platform === filter);

    return (
        <div className="max-w-7xl mx-auto pb-20 px-4">
            {/* Header */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <div className="w-16 h-16 bg-gfg-primary/10 rounded-2xl flex items-center justify-center border border-gfg-primary/20 mx-auto mb-6">
                    <Calendar className="w-8 h-8 text-gfg-primary" />
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                    Contest <span className="gradient-green">Calendar</span>
                </h1>
                <p className="text-gfg-text-muted text-lg font-medium max-w-2xl mx-auto">
                    Stay updated with upcoming coding contests.
                </p>
            </motion.div>

            {/* Filters */}
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-wrap items-center justify-center gap-3 mb-12 bg-white/[0.02] p-4 rounded-2xl border border-white/5 w-fit mx-auto"
            >
                <Filter className="w-4 h-4 text-gfg-text-muted mr-2" />
                {platforms.map(p => (
                    <button
                        key={p}
                        onClick={() => setFilter(p)}
                        className={`px-4 py-2 rounded-xl text-sm font-black tracking-widest uppercase transition-all duration-300 ${
                            filter === p 
                            ? 'bg-gfg-primary text-white shadow-lg shadow-gfg-primary/20 scale-105'
                            : 'bg-white/5 text-gfg-text-muted hover:bg-white/10 hover:text-white border border-white/5'
                        }`}
                    >
                        {p}
                    </button>
                ))}
            </motion.div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredContests.map((contest, i) => {
                        const contestDate = new Date(contest.date);
                        return (
                            <motion.div 
                                key={contest.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                                className="glass-card glass-card-hover p-6 flex flex-col group overflow-hidden relative"
                            >
                                {/* Platform Badge */}
                                <div className="absolute top-0 right-0 p-4">
                                    <span className={`flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest ${contest.color}`}>
                                        {contest.icon}
                                        {contest.platform}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="mt-8 mb-6">
                                    <h3 className="text-xl font-bold text-white mb-4 leading-tight group-hover:text-gfg-primary transition-colors pr-4">
                                        {contest.name}
                                    </h3>
                                    
                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center text-sm font-semibold text-gfg-text-muted group-hover:text-zinc-300 transition-colors">
                                            <Calendar className="w-4 h-4 mr-3 text-gfg-primary" />
                                            {contestDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                                        </div>
                                        <div className="flex items-center text-sm font-semibold text-gfg-text-muted group-hover:text-zinc-300 transition-colors">
                                            <Clock className="w-4 h-4 mr-3 text-sky-500" />
                                            {contestDate.toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' })} • {contest.duration}
                                        </div>
                                    </div>

                                    {/* Timer */}
                                    <div className="mb-8 p-4 bg-[#121212]/50 border border-white/5 rounded-xl">
                                        <p className="text-[10px] uppercase font-black tracking-widest text-gfg-text-muted mb-2 text-center">Starts In</p>
                                        <CountdownTimer targetDate={contest.date} />
                                    </div>
                                </div>

                                {/* Action */}
                                <a 
                                    href={contest.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-auto w-full btn-premium flex items-center justify-center gap-2 group/btn py-3 border-none bg-white/5 hover:bg-gfg-primary/20 text-white"
                                    style={{ background: 'rgba(255,255,255,0.05)' }}
                                >
                                    <span className="text-xs font-black uppercase tracking-widest">View Contest</span>
                                    <ExternalLink className="w-4 h-4 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1 transition-transform" />
                                </a>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            {filteredContests.length === 0 && (
                <div className="text-center py-20 glass-card mx-auto max-w-md">
                    <Calendar className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white">No contests found</h3>
                    <p className="text-gfg-text-muted">No upcoming coding contests for {filter}.</p>
                </div>
            )}
        </div>
    );
};

export default ContestCalendar;
