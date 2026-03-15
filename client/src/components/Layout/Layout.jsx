import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
    return (
        <div className="flex h-screen bg-gfg-dark overflow-hidden flex-col md:flex-row">
            <Sidebar />
            
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col md:ml-72 transition-all duration-300 relative">
                {/* Background Blobs for Main Content */}
                <div className="absolute top-0 right-0 w-full h-full overflow-hidden z-0 pointer-events-none opacity-30">
                    <div className="absolute -top-48 -right-48 w-96 h-96 bg-gfg-primary/5 rounded-full blur-[100px]" />
                </div>

                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-10 relative z-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={window.location.pathname}
                            initial={{ opacity: 0, scale: 0.98, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 1.02, y: -10 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
