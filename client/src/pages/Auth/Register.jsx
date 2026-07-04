import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus, Github, Sparkles } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        githubUrl: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            login(res.data);
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-campus-bg-darker flex justify-center items-center p-4 overflow-hidden">
            {/* Fluid Background Blobs */}
            <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[45vw] h-[45vw] bg-campus-primary/10 rounded-full blur-[120px] animate-fluid" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[55vw] h-[55vw] bg-campus-secondary/10 rounded-full blur-[140px] animate-fluid" style={{ animationDelay: '-7s' }} />
            </div>

            <div className="relative z-10 glass-card p-10 w-full max-w-md border-white/5 backdrop-blur-3xl shadow-2xl">
                <div className="text-center mb-10">
                    <div className="inline-flex w-16 h-16 bg-gradient-to-br from-campus-primary to-campus-secondary rounded-2xl items-center justify-center mb-6 shadow-lg shadow-campus-primary/20">
                        <Sparkles className="text-white w-8 h-8" />
                    </div>
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-2">Join CampusOS</h2>
                    <p className="text-slate-500 font-medium italic">Create your builder identity</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest pl-1">Legal Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input 
                                type="text" 
                                name="name"
                                className="input-glass pl-12"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest pl-1">Campus Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input 
                                type="email" 
                                name="email"
                                className="input-glass pl-12"
                                placeholder="name@campus.edu"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest pl-1">Access Key</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input 
                                type="password" 
                                name="password"
                                className="input-glass pl-12"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest pl-1">GitHub Uplink (Optional)</label>
                        <div className="relative">
                            <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input 
                                type="url" 
                                name="githubUrl"
                                className="input-glass pl-12 text-sm"
                                placeholder="github.com/identity"
                                value={formData.githubUrl}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    
                    <button type="submit" disabled={loading} className="w-full mt-8 py-4 btn-glass text-sm tracking-[0.3em] font-black uppercase flex items-center justify-center gap-3">
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            <><UserPlus size={18} /> Register Node</>
                        )}
                    </button>
                </form>

                <p className="text-center text-slate-500 mt-8 text-xs font-bold uppercase tracking-widest">
                    Already Synced? <Link to="/login" className="text-campus-primary hover:text-white transition-colors underline underline-offset-4 decoration-campus-primary/30">User Login</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
