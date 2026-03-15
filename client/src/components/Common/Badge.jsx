import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, ShieldCheck, Trophy } from 'lucide-react';

const icons = {
  award: <Award className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  shield: <ShieldCheck className="w-6 h-6" />,
  trophy: <Trophy className="w-6 h-6" />,
};

const colors = {
  gold: 'from-yellow-400 to-yellow-600 border-yellow-500 shadow-yellow-500/20 text-yellow-100',
  silver: 'from-gray-300 to-gray-500 border-gray-400 shadow-gray-400/20 text-gray-100',
  bronze: 'from-orange-400 to-orange-700 border-orange-500 shadow-orange-500/20 text-orange-100',
  green: 'from-green-400 to-green-600 border-green-500 shadow-green-500/20 text-green-100',
};

const Badge = ({ title, iconType = 'award', color = 'gold', description }) => {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className={`group relative p-4 rounded-2xl border bg-gradient-to-br ${colors[color]} shadow-xl flex items-center gap-4 cursor-help`}
    >
      <div className="p-3 bg-black/20 rounded-xl backdrop-blur-sm">
        {icons[iconType]}
      </div>
      <div>
        <h4 className="font-black text-sm uppercase tracking-tighter leading-none">{title}</h4>
        <p className="text-[10px] opacity-70 mt-1 font-medium">{description}</p>
      </div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
    </motion.div>
  );
};

export default Badge;
