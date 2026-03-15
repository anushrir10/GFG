import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => {
    return (
        <div className="relative min-h-screen bg-gfg-dark text-gfg-text flex flex-col justify-center items-center overflow-hidden px-4">
            {/* Background Animated Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-24 -left-24 w-96 h-96 bg-gfg-primary/10 rounded-full blur-[120px]"
                />
                <motion.div 
                    animate={{ 
                        scale: [1, 1.3, 1],
                        x: [0, -60, 0],
                        y: [0, -40, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-gfg-primary/5 rounded-full blur-[140px]"
                />
            </div>

            {/* Hero Content */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center flex flex-col items-center"
            >
                {/* GfG Logo — top center, transparent, no background */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-8"
                    style={{ background: 'transparent', backgroundColor: 'transparent' }}
                >
                    <img
                        src="/gfg-logo.png"
                        alt="GeeksforGeeks Logo"
                        style={{
                            height: 'clamp(100px, 14vw, 160px)',
                            width: 'auto',
                            display: 'block',
                            objectFit: 'contain',
                            background: 'transparent',
                            backgroundColor: 'transparent',
                            border: 'none',
                            boxShadow: 'none',
                            padding: 0,
                            mixBlendMode: 'screen',
                        }}
                    />
                </motion.div>

                {/* Campus Hub Title — directly below the logo */}
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-6xl md:text-8xl font-black mb-6 tracking-tight"
                >
                    <span className="text-white">Campus </span>
                    <span className="gradient-green text-glow">Hub</span>
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-xl text-gfg-text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    The definitive digital arena for GeeksforGeeks developers. 
                    Redefining how student developers <span className="text-white font-medium">learn, collaborate, and compete.</span>
                </motion.p>
                
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-5 justify-center mt-2"
                >
                    <Link to="/register" className="btn-premium flex items-center justify-center min-w-[180px]">
                        Join Community
                    </Link>
                    <Link to="/login" className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex items-center justify-center min-w-[180px]">
                        Member Login
                    </Link>
                </motion.div>
            </motion.div>

            
            {/* Stats Section */}
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="relative z-10 mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl"
            >
                {[
                    { label: "Active Members", val: "150+" },
                    { label: "Events Hosted", val: "42" },
                    { label: "Problems Solved", val: "3,500+" }
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -5 }}
                        className="glass-card glass-card-hover p-8 text-center"
                    >
                        <h3 className="text-4xl font-black gradient-green mb-2">{stat.val}</h3>
                        <p className="text-gfg-text-muted font-medium tracking-wide uppercase text-xs">{stat.label}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default LandingPage;
