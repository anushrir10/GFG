import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus, Github } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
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
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            login(res.data);
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen bg-[#121212] flex justify-center items-center p-4">
            <div className="bg-[#1e1e1e] border border-[#333] p-8 rounded-xl w-full max-w-md">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Join GfG Hub</h2>
                    <p className="text-gray-400 mt-2">Create your student developer profile</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                        <input 
                            type="text" 
                            name="name"
                            className="w-full px-4 py-2 bg-[#121212] border border-[#333] rounded-lg focus:outline-none focus:border-[#2f8d46] text-white"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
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
                        Register Account
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6 text-sm">
                    Already have an account? <Link to="/login" className="text-[#2f8d46] hover:underline">Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
