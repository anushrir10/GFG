import React from 'react';
import { motion } from 'framer-motion';

const PrimaryButton = ({ children, onClick, type = 'button', className = '', disabledRef = false }) => {
  return (
    <motion.button
      whileHover={{ 
        scale: 1.05, 
        y: -2,
        boxShadow: '0 0 25px rgba(99, 102, 241, 0.5)' 
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      type={type}
      onClick={onClick}
      disabled={disabledRef}
      className={`btn-glass flex items-center justify-center gap-2 ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default PrimaryButton;
