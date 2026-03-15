import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Github } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        githubUrl: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            login(res.data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#121212] flex justify-center items-center p-4 overflow-hidden">
            {/* Animated Background: Falling Code Streaks */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {[...Array(12)].map((_, i) => (
                    <div 
                        key={i}
                        className="absolute w-[1px] bg-gradient-to-b from-transparent via-[#00a651] to-transparent shadow-[0_0_8px_#00a651] animate-code-fall opacity-0"
                        style={{
                            left: `${Math.random() * 100}%`,
                            height: `${Math.random() * 30 + 20}%`,
                            animationDuration: `${Math.random() * 5 + 8}s`,
                            animationDelay: `${Math.random() * 5}s`
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 bg-[#1e1e1e] border border-[#333] p-8 rounded-xl w-full max-w-md">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
                    <p className="text-gray-400 mt-2">Login to your GfG Hub account</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                        <input 
                            type="email" 
                            name="email"
                            className="w-full px-4 py-2 bg-[#121212] border border-[#333] rounded-lg focus:outline-none focus:border-[#2f8d46] text-white"
                            placeholder="student@university.edu"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                        <input 
                            type="password" 
                            name="password"
                            className="w-full px-4 py-2 bg-[#121212] border border-[#333] rounded-lg focus:outline-none focus:border-[#2f8d46] text-white"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">GitHub Profile URL (Optional)</label>
                        <div className="relative">
                            <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input 
                                type="url" 
                                name="githubUrl"
                                className="w-full pl-10 pr-4 py-2 bg-[#121212] border border-[#333] rounded-lg focus:outline-none focus:border-[#2f8d46] text-white text-sm"
                                placeholder="https://github.com/username"
                                value={formData.githubUrl}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    
                    <button type="submit" className="w-full py-3 bg-[#2f8d46] text-white rounded-lg hover:bg-[#226f34] transition-colors font-medium mt-6">
                        Sign In
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6 text-sm">
                    Don't have an account? <Link to="/register" className="text-[#2f8d46] hover:underline">Register</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
