import React from 'react';
import { Github, CheckCircle, Flame, Award } from 'lucide-react';
import ActivityHeatmap from '../../components/Common/ActivityHeatmap';
import Badge from '../../components/Common/Badge';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
    const { user: authUser, loading } = useAuth();
    
    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-gfg-primary/20 border-t-gfg-primary rounded-full animate-spin" />
                <p className="text-gfg-text-muted font-bold tracking-widest uppercase text-xs">Accessing Profile...</p>
            </div>
        </div>
    );

    if (!authUser) return <div className="text-white p-8">Please login to view your profile.</div>;

    // Use database user data, fallback to mock only for fields not yet in DB
    const user = {
        name: authUser?.name || "Member",
        bio: authUser?.bio || "GfG Campus Student",
        skills: authUser?.skills && authUser.skills.length > 0 ? authUser.skills : ["React", "Data Structures"],
        problemsSolved: authUser?.points ? Math.floor(authUser.points / 10) : (authUser?.problemsSolved || 0),
        codingStreak: authUser?.codingStreak || 0,
        longestStreak: authUser?.longestStreak || 0,
        points: authUser?.points || 0,
        github: authUser?.github || "#",
        badges: authUser?.badges && authUser.badges.length > 0 ? authUser.badges : [
          { title: "Campus Pioneer", icon: "shield", color: "green", desc: "One of the first members of GfG Campus Hub" }
        ],
        activityLog: authUser?.activityLog && authUser.activityLog.length > 0 ? authUser.activityLog : [
          { date: new Date().toISOString(), type: 'login' }
        ]
    };

    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('') : "U";

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Header section */}
            <div className="bg-[#1e1e1e] border border-[#333] rounded-xl p-8 flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-[#2f8d46] rounded-xl flex items-center justify-center text-3xl font-bold text-white uppercase shadow-lg shadow-gfg-primary/10 overflow-hidden border border-white/5">
                    {authUser?.avatar ? (
                        <img 
                            src={authUser.avatar} 
                            alt="Avatar" 
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        initials
                    )}
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mt-2">
                        <p className="text-gray-400 max-w-lg">{user.bio}</p>
                        <span className="hidden md:inline text-zinc-600">•</span>
                        {user.github && user.github !== "#" ? (
                            <a href={user.github} target="_blank" rel="noreferrer" className="inline-flex items-center text-[#2f8d46] hover:underline font-bold">
                                <Github className="w-4 h-4 mr-2" />
                                GitHub Profile
                            </a>
                        ) : (
                            <button 
                                onClick={() => {
                                    const url = prompt("Enter your GitHub Profile URL:");
                                    if(url) {
                                        // Update state logic would go here in a real app
                                        alert("GitHub profile linked! (Demo only)");
                                    }
                                }}
                                className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-zinc-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all"
                            >
                                <Github className="w-3 h-3" /> Link GitHub Profile
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stats Cards */}
                <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl text-center">
                    <CheckCircle className="w-8 h-8 text-[#2f8d46] mx-auto mb-2" />
                    <h3 className="text-3xl font-bold text-white">{user.problemsSolved}</h3>
                    <p className="text-gray-400 text-sm">Problems Solved</p>
                </div>
                <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl text-center">
                    <Flame className="w-8 h-8 text-[#ff6b6b] mx-auto mb-2" />
                    <h3 className="text-3xl font-bold text-white">{user.codingStreak} / {user.longestStreak}</h3>
                    <p className="text-gray-400 text-sm">Streak (Current/Max)</p>
                </div>
                <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl text-center">
                    <Award className="w-8 h-8 text-[#feca57] mx-auto mb-2" />
                    <h3 className="text-3xl font-bold text-white">{user.points}</h3>
                    <p className="text-gray-400 text-sm">Total Points</p>
                </div>
            </div>

            <ActivityHeatmap activities={user.activityLog} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Skills */}
                <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-white mb-4">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {user.skills.map(skill => (
                            <span key={skill} className="px-3 py-1 bg-[#121212] border border-[#2f8d46] text-[#2f8d46] rounded-full text-sm">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Badges */}
                <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-white mb-6">Achievements</h3>
                    <div className="grid grid-cols-1 gap-4">
                        {user.badges.map(badge => (
                            <Badge 
                                key={badge.title} 
                                title={badge.title} 
                                iconType={badge.icon} 
                                color={badge.color} 
                                description={badge.desc}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
