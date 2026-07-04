import { motion } from 'framer-motion';
import { Target, Users, BookOpen, Award, Linkedin, Cpu, Zap, Globe, Sparkles } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';

const About = () => {
    const objectives = [
        {
            icon: Target,
            title: "Advanced Coding Culture",
            description: "Fostering an environment where every student is motivated to solve complex problems and learn daily."
        },
        {
            icon: Cpu,
            title: "Technical Mastery",
            description: "Structured guidance and resources to help students crack technical interviews at top-tier companies."
        },
        {
            icon: Users,
            title: "Peer Protocol",
            description: "Encouraging collaborative learning through study groups, peer mentoring, and group projects."
        },
        {
            icon: Zap,
            title: "High-Node Events",
            description: "Conducting regular coding contests, workshops, and hackathons to test and improve skills."
        }
    ];

    const coordinators = [
        {
            name: "Dr. Sandeep Giri",
            role: "Master Protocol Architect",
            image: "https://media.geeksforgeeks.org/wp-content/uploads/20210323112255/GeeksforGeeks-Admin.png",
            linkedin: "#"
        },
        {
            name: "John Doe",
            role: "Protocol President",
            image: "https://api.dicebear.com/7.x/adventurer/svg?seed=John",
            linkedin: "#"
        },
        {
            name: "Jane Smith",
            role: "Technical Overseer",
            image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Jane",
            linkedin: "#"
        },
        {
            name: "Alex Wilson",
            role: "Event Synchronizer",
            image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Alex",
            linkedin: "#"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-32 pb-32 px-4 relative">
            {/* Hero Section */}
            <div className="flex flex-col items-center text-center space-y-6 pt-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl flex items-center justify-center shadow-xl shadow-campus-primary/20"
                >
                    <Globe className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        The <span className="gradient-text italic">Protocol</span>
                    </h1>
                    <p className="text-slate-500 max-w-3xl mx-auto mt-6 text-sm md:text-base font-black uppercase text-[10px] tracking-[0.4em] italic leading-relaxed">
                        CampusOS is more than a platform—it's a decentralized hub for neural growth and technical excellence. 
                        We synchronize students with industry-standard protocols, bridging the gap between theory and deployment.
                    </p>
                </motion.div>
            </div>

            {/* Mission & Objectives */}
            <div className="space-y-16">
                <div className="flex items-center gap-6 justify-center">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent to-campus-primary/50" />
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Core <span className="text-campus-secondary">Directives</span></h2>
                    <div className="h-px w-24 bg-gradient-to-l from-transparent to-campus-primary/50" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-4 md:px-0">
                    {objectives.map((obj, index) => (
                        <GlassCard
                            key={index}
                            className="p-10 space-y-6 group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-campus-primary/10 transition-all duration-500 shadow-xl">
                                <obj.icon className="text-campus-primary" size={28} />
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-2xl font-black text-white leading-tight tracking-tighter group-hover:text-campus-primary transition-colors uppercase">{obj.title}</h3>
                                <p className="text-text-secondary text-xs font-medium italic leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">"{obj.description}"</p>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>

            {/* Club Coordinators */}
            <div className="space-y-16">
                <div className="flex items-center gap-6 justify-center">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent to-campus-secondary/50" />
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Elite <span className="text-campus-accent">Units</span></h2>
                    <div className="h-px w-24 bg-gradient-to-l from-transparent to-campus-secondary/50" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {coordinators.map((coord, index) => (
                        <GlassCard
                            key={index}
                            className="group p-2 text-center overflow-hidden rounded-[3rem]"
                        >
                            <div className="bg-white/[0.02] rounded-[2.5rem] p-8 h-full flex flex-col items-center gap-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-campus-primary/5 blur-3xl rounded-full" />
                                
                                <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 overflow-hidden rounded-[2.5rem] border-2 border-white/10 group-hover:border-campus-primary/50 transition-all duration-700 shadow-2xl">
                                    <img 
                                        src={coord.image} 
                                        alt={coord.name} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                                        <a 
                                            href={coord.linkedin} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="bg-white p-3 rounded-2xl hover:bg-campus-primary text-black hover:text-white transition-all backdrop-blur-md shadow-xl active:scale-90"
                                        >
                                            <Linkedin size={20} />
                                        </a>
                                    </div>
                                </div>
                                <div className="space-y-2 relative z-10">
                                    <h3 className="text-xl font-black text-white tracking-tighter uppercase">{coord.name}</h3>
                                    <p className="text-campus-primary text-[9px] font-black tracking-[0.3em] uppercase italic opacity-70 group-hover:opacity-100 transition-opacity">{coord.role}</p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/4 -right-20 w-80 h-80 bg-campus-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-campus-secondary/5 rounded-full blur-[120px] pointer-events-none" />
        </div>
    );
};

export default About;
