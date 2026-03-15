import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createAvatar } from '@dicebear/core';
import { adventurer, adventurerNeutral } from '@dicebear/collection';
import { 
    Save, 
    RefreshCcw, 
    User, 
    Palette, 
    Scissors, 
    Glasses as GlassesIcon, 
    Shirt, 
    Sparkles,
    ChevronLeft
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AvatarBuilder = () => {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [gender, setGender] = useState('male'); // male or female
    
    // Default configuration based on user or defaults
    const [config, setConfig] = useState(user?.avatarConfig || {
        hair: 'short19',
        hairColor: '2c1b18',
        skinColor: 'f5d1b5',
        glasses: 'none',
        clothing: 'shirt',
        accessories: 'none',
        features: 'none'
    });

    // Options for adventurer collection
    const options = {
        male: {
            hair: ['short01', 'short02', 'short03', 'short04', 'short05', 'short06', 'short07', 'short08', 'short09', 'short10', 'short11', 'short12', 'short13', 'short14', 'short15', 'short16', 'short17', 'short18', 'short19'],
            glasses: ['none', 'variant01', 'variant02', 'variant03', 'variant04', 'variant05'],
            clothing: ['shirt', 'hoodie', 'vneck', 'tankTop'],
            accessories: ['none', 'earring', 'headset', 'mask'],
        },
        female: {
            hair: ['long01', 'long02', 'long03', 'long04', 'long05', 'long06', 'long07', 'long08', 'long09', 'long10', 'long11', 'long12', 'long13', 'long14', 'long15', 'long16', 'long17', 'long18', 'long19'],
            glasses: ['none', 'variant01', 'variant02', 'variant03', 'variant04', 'variant05'],
            clothing: ['shirt', 'hoodie', 'vneck', 'tankTop'],
            accessories: ['none', 'earring', 'headset', 'mask'],
        },
        colors: {
            hair: ['2c1b18', '4e2b1f', '854442', 'b55239', 'd2a679', 'e6be8a', 'f5e1c8', '505050', '202020'],
            skin: ['f5d1b5', 'f1c27d', 'e0ac69', '8d5524', 'c68642', '3c2020']
        }
    };

    // Update hair based on gender toggle
    useEffect(() => {
        if (gender === 'male' && !config.hair?.startsWith('short')) {
            setConfig(prev => ({ ...prev, hair: 'short01' }));
        } else if (gender === 'female' && !config.hair?.startsWith('long')) {
            setConfig(prev => ({ ...prev, hair: 'long01' }));
        }
    }, [gender]);

    const avatarDataUri = useMemo(() => {
        try {
            const avatar = createAvatar(adventurer, {
                seed: user?.email || 'default',
                hair: [config.hair],
                hairColor: [config.hairColor],
                skinColor: [config.skinColor],
                glasses: config.glasses === 'none' ? [] : [config.glasses],
                glassesProbability: config.glasses === 'none' ? 0 : 100,
                clothing: [config.clothing],
                features: config.features === 'none' ? [] : [config.features],
                accessories: config.accessories === 'none' ? [] : [config.accessories],
                accessoriesProbability: config.accessories === 'none' ? 0 : 100,
            });
            // Use synchronous method as requested
            return avatar.toDataUriSync ? avatar.toDataUriSync() : avatar.toDataUri();
        } catch (e) {
            console.error('Avatar generation error', e);
            return '';
        }
    }, [config, user?.email]);

    const handleSave = async () => {
        setSaving(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.put('http://localhost:5000/api/users/avatar', {
                avatarConfig: config,
                avatar: avatarDataUri
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success) {
                // Update local auth context
                setUser(prev => ({ 
                    ...prev, 
                    avatarConfig: res.data.avatarConfig, 
                    avatar: res.data.avatar 
                }));
                alert('Avatar saved successfully 🎉');
                navigate('/dashboard/profile');
            }
        } catch (err) {
            console.error('Failed to save avatar', err);
            alert('Avatar could not be saved. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const updateConfig = (key, value) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    const ControlSection = ({ title, icon: Icon, children }) => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-400 group">
                <Icon size={18} className="text-gfg-primary group-hover:scale-110 transition-transform" />
                <span className="text-xs font-black uppercase tracking-widest">{title}</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {children}
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-10 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <button 
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-4 group"
                    >
                        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs font-bold uppercase tracking-widest">Back</span>
                    </button>
                    <h1 className="text-4xl font-black text-white">
                        Avatar <span className="gradient-green">Builder</span>
                    </h1>
                    <p className="text-gfg-text-muted mt-2 font-medium">Customize your digital identity on GfG Hub.</p>
                </div>
                
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSave}
                    disabled={saving}
                    className="btn-premium flex items-center gap-3 px-8 py-4 disabled:opacity-50"
                >
                    {saving ? <RefreshCcw className="animate-spin" size={20} /> : <Save size={20} />}
                    <span className="font-black text-sm uppercase tracking-widest">Save Avatar</span>
                </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Preview Section */}
                <div className="lg:col-span-5 space-y-6">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-10 flex flex-col items-center justify-center relative overflow-hidden group border-gfg-primary/20 aspect-square"
                    >
                        {/* Background Decoration */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gfg-primary/10 to-transparent opacity-50 pointer-events-none" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gfg-primary/5 rounded-full blur-3xl" />
                        
                        <div className="relative z-10 w-full aspect-square max-w-[280px] rounded-[3rem] overflow-hidden shadow-2xl shadow-black/50 border-4 border-white/10 p-2 bg-zinc-900/50">
                            <img 
                                src={avatarDataUri} 
                                alt="Avatar Preview" 
                                className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        
                        <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gfg-primary">
                            <Sparkles size={14} /> Live Preview
                        </div>
                    </motion.div>

                    {/* Gender Tabs */}
                    <div className="flex bg-zinc-900/50 p-1.5 rounded-2xl border border-white/10">
                        <button 
                            onClick={() => setGender('male')}
                            className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest transition-all ${gender === 'male' ? 'bg-gfg-primary text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            <User size={16} /> Male
                        </button>
                        <button 
                            onClick={() => setGender('female')}
                            className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest transition-all ${gender === 'female' ? 'bg-gfg-primary text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            <User size={16} /> Female
                        </button>
                    </div>
                </div>

                {/* Controls Section */}
                <div className="lg:col-span-7 space-y-10 glass-card p-8 md:p-10 border-white/5 bg-zinc-900/40">
                    {/* Hairstyle */}
                    <ControlSection title="Hairstyle" icon={Scissors}>
                        {options[gender].hair.map(h => (
                            <button
                                key={h}
                                onClick={() => updateConfig('hair', h)}
                                className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center font-bold text-[10px] ${config.hair === h ? 'border-gfg-primary bg-gfg-primary/10 text-white' : 'border-white/5 text-zinc-500 hover:border-white/20'}`}
                            >
                                {h.slice(-2)}
                            </button>
                        ))}
                    </ControlSection>

                    {/* Hair & Skin Color */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-zinc-400">
                                <Palette size={18} className="text-gfg-primary" />
                                <span className="text-xs font-black uppercase tracking-widest">Hair Color</span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {options.colors.hair.map(c => (
                                    <button
                                        key={c}
                                        onClick={() => updateConfig('hairColor', c)}
                                        className={`w-8 h-8 rounded-full border-2 transition-all ${config.hairColor === c ? 'border-white scale-115 shadow-lg shadow-black/50' : 'border-transparent hover:scale-110'}`}
                                        style={{ backgroundColor: `#${c}` }}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-zinc-400">
                                <Palette size={18} className="text-gfg-primary" />
                                <span className="text-xs font-black uppercase tracking-widest">Skin Tone</span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {options.colors.skin.map(c => (
                                    <button
                                        key={c}
                                        onClick={() => updateConfig('skinColor', c)}
                                        className={`w-8 h-8 rounded-full border-2 transition-all ${config.skinColor === c ? 'border-white scale-115 shadow-lg shadow-black/50' : 'border-transparent hover:scale-110'}`}
                                        style={{ backgroundColor: `#${c}` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Accessories & Extras */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <ControlSection title="Glasses" icon={GlassesIcon}>
                            {options[gender].glasses.map(g => (
                                <button
                                    key={g}
                                    onClick={() => updateConfig('glasses', g)}
                                    className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center font-bold text-[8px] uppercase ${config.glasses === g ? 'border-gfg-primary bg-gfg-primary/10 text-white' : 'border-white/5 text-zinc-500 hover:border-white/20'}`}
                                >
                                    {g === 'none' ? 'None' : g.slice(-2)}
                                </button>
                            ))}
                        </ControlSection>
                        <ControlSection title="Clothing" icon={Shirt}>
                            {options[gender].clothing.map(c => (
                                <button
                                    key={c}
                                    onClick={() => updateConfig('clothing', c)}
                                    className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center font-bold text-[8px] uppercase ${config.clothing === c ? 'border-gfg-primary bg-gfg-primary/10 text-white' : 'border-white/5 text-zinc-500 hover:border-white/20'}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </ControlSection>
                    </div>

                    <ControlSection title="Accessories" icon={Sparkles}>
                        {options[gender].accessories.map(a => (
                            <button
                                key={a}
                                onClick={() => updateConfig('accessories', a)}
                                className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center font-bold text-[8px] uppercase ${config.accessories === a ? 'border-gfg-primary bg-gfg-primary/10 text-white' : 'border-white/5 text-zinc-500 hover:border-white/20'}`}
                            >
                                {a}
                            </button>
                        ))}
                    </ControlSection>
                </div>
            </div>
        </div>
    );
};

export default AvatarBuilder;
