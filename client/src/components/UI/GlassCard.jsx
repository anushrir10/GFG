import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { 
        y: -8, 
        transition: { duration: 0.3, ease: 'easeOut' }
      } : {}}
      className={`glass-card p-6 ${hover ? 'glass-card-hover' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
