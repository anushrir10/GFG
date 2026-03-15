import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, BookOpen, Award, Linkedin } from 'lucide-react';

const About = () => {
    const objectives = [
        {
            icon: Target,
            title: "Improve Coding Culture",
            description: "Fostering an environment where every student is motivated to solve complex problems and learn daily."
        },
        {
            icon: BookOpen,
            title: "Interview Preparation",
            description: "Structured guidance and resources to help students crack technical interviews at top-tier companies."
        },
        {
            icon: Users,
            title: "Peer Learning",
            description: "Encouraging collaborative learning through study groups, peer mentoring, and group projects."
        },
        {
            icon: Award,
            title: "Organizing Events",
            description: "Conducting regular coding contests, workshops, and hackathons to test and improve skills."
        }
    ];

    const coordinators = [
        {
            name: "Dr. Sandeep Giri",
            role: "Faculty Coordinator",
            image: "https://media.geeksforgeeks.org/wp-content/uploads/20210323112255/GeeksforGeeks-Admin.png",
            linkedin: "#"
        },
        {
            name: "John Doe",
            role: "President",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
            linkedin: "#"
        },
        {
            name: "Jane Smith",
            role: "Technical Lead",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
            linkedin: "#"
        },
        {
            name: "Alex Wilson",
            role: "Event Lead",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
            linkedin: "#"
        }
    ];

    return (
        <div className="space-y-12 pb-10">
            {/* Hero Section / Introduction */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-4"
            >
                <h1 className="text-4xl md:text-5xl font-black gradient-green inline-block">
                    About GFG Campus Club
                </h1>
                <p className="text-gfg-text-muted max-w-3xl mx-auto text-lg leading-relaxed">
                    The GeeksforGeeks Campus Club is a student-led community dedicated to fostering a strong programming culture on campus. 
                    We bridge the gap between academic learning and industry requirements by providing a platform for students to 
                    hone their coding, problem-solving, and professional skills through peer interaction and expert guidance.
                </p>
            </motion.div>

            {/* Mission & Objectives */}
            <div className="space-y-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-1 h-gfg-primary rounded-full bg-gfg-primary" />
                    <h2 className="text-2xl font-bold text-white">Our Mission & Objectives</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {objectives.map((obj, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card glass-card-hover p-6 border-white/5 space-y-4 shadow-lg shadow-gfg-primary/5"
                        >
                            <div className="w-12 h-12 rounded-xl bg-gfg-primary/10 flex items-center justify-center text-gfg-primary">
                                <obj.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white leading-tight">{obj.title}</h3>
                            <p className="text-gfg-text-muted text-sm leading-relaxed">{obj.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Club Coordinators */}
            <div className="space-y-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-1 h-gfg-primary rounded-full bg-gfg-primary" />
                    <h2 className="text-2xl font-bold text-white">Meet the Coordinators</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coordinators.map((coord, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + 0.4 }}
                            className="glass-card glass-card-hover group p-4 border-white/5 text-center space-y-4"
                        >
                            <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40 overflow-hidden rounded-2xl border-2 border-white/10 group-hover:border-gfg-primary/50 transition-colors">
                                <img 
                                    src={coord.image} 
                                    alt={coord.name} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gfg-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                                    <a 
                                        href={coord.linkedin} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="bg-white/10 p-2 rounded-full hover:bg-gfg-primary hover:text-white transition-all backdrop-blur-md"
                                    >
                                        <Linkedin size={18} />
                                    </a>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{coord.name}</h3>
                                <p className="text-gfg-primary text-sm font-semibold tracking-wide uppercase">{coord.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
