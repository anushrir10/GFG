import React from 'react';
import { Outlet } from 'react-router-dom';
import FloatingNavbar from './FloatingNavbar';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
    return (
        <div className="min-h-screen bg-campus-bg-darker overflow-x-hidden relative flex flex-col">
            {/* Background Aesthetics */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-campus-primary/10 rounded-full blur-[150px] animate-fluid" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-campus-secondary/15 rounded-full blur-[130px] animate-fluid" style={{ animationDelay: '-7s' }} />
                <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] bg-campus-primary/5 rounded-full blur-[100px] animate-fluid" style={{ animationDelay: '-3s' }} />
            </div>

            <FloatingNavbar />
            
            {/* Main Content Area */}
            <div className="flex-1 transition-all duration-300 relative z-10 pt-24 md:pt-32">
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={window.location.pathname}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default Layout;
