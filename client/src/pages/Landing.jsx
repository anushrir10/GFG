import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import PrimaryButton from '../components/UI/PrimaryButton';

const LandingPage = () => {
    return (
        <div className="relative min-h-[90vh] flex flex-col justify-center items-center px-4">
            {/* Hero Content */}
            <div className="relative z-10 text-center flex flex-col items-center">
                {/* Branding Icon */}
                <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="mb-8 w-20 h-20 bg-primary-gradient rounded-[2rem] flex items-center justify-center shadow-2xl shadow-campus-primary/30"
                >
                    <Sparkles className="text-white w-10 h-10" />
                </motion.div>
 
                {/* CampusOS Title */}
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-7xl md:text-9xl font-extrabold mb-6 tracking-tighter"
                >
                    <span className="text-white">Campus</span>
                    <span className="gradient-campus text-glow">OS</span>
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed font-medium"
                >
                    The OS for the next generation of student builders. 
                    A unified digital arena to <span className="text-white font-bold">code, collaborate, and scale</span> your campus startup.
                </motion.p>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <Link to="/register">
                      <PrimaryButton className="px-10 py-5 text-lg min-w-[220px]">
                        Get Started <ArrowRight className="w-5 h-5 ml-2" />
                      </PrimaryButton>
                    </Link>
                    <Link to="/login" className="px-10 py-5 glass-panel rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center justify-center min-w-[220px] text-lg font-bold text-white">
                        Member Login
                    </Link>
                </motion.div>
            </div>

            {/* Stats Section */}
            <div className="relative z-10 mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                {[
                    { label: "Builders", val: "500+" },
                    { label: "Ventures", val: "24" },
                    { label: "Resources", val: "100GB+" }
                ].map((stat, i) => (
                    <GlassCard 
                        key={i}
                        className="p-10 text-center"
                    >
                        <h3 className="text-5xl font-black gradient-campus mb-2 group-hover:scale-110 transition-transform duration-300">{stat.val}</h3>
                        <p className="text-text-secondary font-black tracking-widest uppercase text-xs">{stat.label}</p>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};

export default LandingPage;
