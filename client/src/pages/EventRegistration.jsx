import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Book, GraduationCap, Mail, Phone, Code, BarChart, CheckCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const EventRegistration = () => {
    const { user: authUser } = useAuth();
    const { eventId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        department: '',
        yearOfStudy: '',
        email: '',
        phoneNumber: '+91 ',
        languages: '',
        experienceLevel: 'Beginner'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^\+91\s?[6-9]\d{9}$/;
        return phoneRegex.test(phone);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Phone is now optional as per new requirements
        if (formData.phoneNumber.trim() !== '+91' && formData.phoneNumber.trim() !== '' && !validatePhone(formData.phoneNumber)) {
            setError('Please enter a valid Indian phone number starting with +91 followed by 10 digits, or leave it blank.');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            // User ID is usually handled by the backend from the token, 
            // but the user requested sending it. We'll get it from the user context if available, 
            // or just let the backend handle it. However, the requirement says "form sends correct field names".
            
        if (!authUser) {
            setError('Please log in to register for events.');
            setLoading(false);
            return;
        }

        const response = await axios.post(`http://localhost:5000/api/events/${eventId}/register`, {
            event_id: eventId,
            user_id: authUser._id || authUser.id,
            year_of_study: formData.yearOfStudy,
            phone_number: formData.phoneNumber.trim() === '+91' ? '' : formData.phoneNumber
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
            alert("🎉 Registration Successful! You have been registered for this event.");
            // Reset some form state if needed, or just stay here
            setFormData(prev => ({
                ...prev,
                phoneNumber: '+91 ',
            }));
        } else {
            setError(response.data.message || 'Registration failed. Please try again.');
        }
        } catch (err) {
            console.error('[REGISTRATION_ERROR]', err);
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 pb-10">
            <div className="space-y-2">
                <h1 className="text-4xl font-black text-white">Event <span className="gradient-green">Registration</span></h1>
                <p className="text-gfg-text-muted">Fill in your details to secure your spot for the event.</p>
            </div>

            <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="glass-card p-8 md:p-10 space-y-6 border-white/5 shadow-2xl"
            >
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs font-bold flex items-center gap-3"
                    >
                        <AlertCircle size={16} />
                        {error}
                    </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                            <User size={16} className="text-gfg-primary" /> Full Name
                        </label>
                        <input 
                            required
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="e.g. Rahul Sharma"
                            className="input-premium"
                        />
                    </div>

                    {/* Department */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                            <Book size={16} className="text-gfg-primary" /> Department
                        </label>
                        <input 
                            required
                            type="text"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            placeholder="e.g. Computer Science"
                            className="input-premium"
                        />
                    </div>

                    {/* Year of Study */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                            <GraduationCap size={16} className="text-gfg-primary" /> Year of Study
                        </label>
                        <select 
                            required
                            name="yearOfStudy"
                            value={formData.yearOfStudy}
                            onChange={handleChange}
                            className="input-premium bg-zinc-900 focus:ring-2 focus:ring-gfg-primary outline-none"
                        >
                            <option value="" disabled>Select Year</option>
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year">2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="4th Year">4th Year</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                            <Phone size={16} className="text-gfg-primary" /> Phone Number
                        </label>
                        <input 
                            required
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            placeholder="e.g. +91 9876543210"
                            className="input-premium"
                        />
                    </div>
                </div>

                {/* Email - Full Width */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                        <Mail size={16} className="text-gfg-primary" /> Email Address
                    </label>
                    <input 
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. rahul@example.com"
                        className="input-premium"
                    />
                </div>

                {/* Programming Languages */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                        <Code size={16} className="text-gfg-primary" /> Programming Languages Known
                    </label>
                    <input 
                        required
                        type="text"
                        name="languages"
                        value={formData.languages}
                        onChange={handleChange}
                        placeholder="e.g. C++, Java, Python"
                        className="input-premium"
                    />
                </div>

                {/* Experience Level */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-400 flex items-center gap-2">
                        <BarChart size={16} className="text-gfg-primary" /> Experience Level
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                        {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                            <button
                                key={level}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level }))}
                                className={`py-3 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all ${
                                    formData.experienceLevel === level 
                                    ? 'bg-gfg-primary border-gfg-primary text-white shadow-lg shadow-gfg-primary/30' 
                                    : 'bg-white/5 border-white/10 text-zinc-500 hover:border-gfg-primary/30'
                                }`}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="btn-premium w-full py-4 text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                    >
                        {loading ? (
                             <motion.div 
                             animate={{ rotate: 360 }}
                             transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                             className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full"
                         />
                        ) : 'Submit Registration'}
                    </button>
                </div>
            </motion.form>
        </div>
    );
};

export default EventRegistration;
