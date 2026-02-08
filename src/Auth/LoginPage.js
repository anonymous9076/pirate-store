import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useAuth';
import { Input } from '../Components/common/Input';
import { Button } from '../Components/common/Button';
import { FaGoogle, FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();
    const { login, isPending } = useLogin();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData, {
            onSuccess: (data) => {
                const role = data.user.role;
                if (role === 'admin') navigate('/admin/dashboard');
                else if (role === 'dealer') navigate('/dealer/dashboard');
                else navigate('/');
            },
        });
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Navbar />

            <main className="flex-1 flex flex-col lg:flex-row h-full">
                {/* Left Side: Illustration / Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="hidden lg:flex lg:w-1/2 bg-primary-600 relative overflow-hidden"
                >
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=1600&auto=format&fit=crop"
                            alt="Comic Store Hero"
                            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                        />
                    </div>
                    <div className="relative z-10 w-full flex flex-col items-center justify-center p-12 text-white">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="mb-8 p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20"
                        >
                            <span className="text-6xl">📚</span>
                        </motion.div>
                        <h2 className="text-5xl font-display font-black mb-6 tracking-tighter text-center">
                            A World of <span className="text-accent-300 italic">Comics</span> Awaits
                        </h2>
                        <p className="text-xl text-primary-100 text-center max-w-md font-medium leading-relaxed">
                            Log in to access your collection, track your orders, and join our global community of comic enthusiasts.
                        </p>
                    </div>
                    {/* Decorative shapes */}
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-400/20 rounded-full blur-3xl -mb-32 -mr-32"></div>
                </motion.div>

                {/* Right Side: Login Form */}
                <div className="flex-1 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-gray-50">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full max-w-md"
                    >
                        <div className="mb-10 lg:hidden text-center">
                            <h1 className="text-3xl font-display font-black text-primary-700 tracking-tighter">ComicStore</h1>
                        </div>

                        <div className="mb-10 text-center sm:text-left">
                            <h2 className="text-4xl font-display font-extrabold text-gray-900 tracking-tight sm:text-4xl mb-4">
                                Welcome <span className="text-primary-600">Back</span>
                            </h2>
                            <p className="text-gray-500 font-medium">Please enter your details to log in.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <Input
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="name@example.com"
                                    required
                                />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="space-y-1"
                            >
                                <Input
                                    label="Password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                />
                                <div className="flex justify-end">
                                    <Link to="/forgot-password" size="sm" className="text-xs font-bold text-primary-600 hover:text-primary-700 uppercase tracking-widest hover:underline transition-all">
                                        Forgot Password?
                                    </Link>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Button
                                    type="submit"
                                    className="w-full py-4 h-auto text-lg font-bold shadow-xl shadow-primary-200 mt-2"
                                    loading={isPending}
                                >
                                    LOG IN
                                </Button>
                            </motion.div>
                        </form>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-10"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-gray-50 text-gray-400 font-bold uppercase tracking-widest text-[10px]">or continue with</span>
                                </div>
                            </div>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button className="flex items-center justify-center space-x-3 py-3 border-2 border-white bg-white shadow-sm rounded-2xl hover:bg-gray-50 hover:border-gray-100 transition-all active:scale-95 group">
                                    <FaGoogle className="text-red-500 w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm font-bold text-gray-700">Google</span>
                                </button>
                                <button className="flex items-center justify-center space-x-3 py-3 border-2 border-white bg-white shadow-sm rounded-2xl hover:bg-gray-50 hover:border-gray-100 transition-all active:scale-95 group">
                                    <FaGithub className="text-gray-900 w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm font-bold text-gray-700">GitHub</span>
                                </button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="mt-12 pt-8 border-t border-gray-200 text-center"
                        >
                            <p className="text-sm text-gray-500 font-medium">
                                New on ComicStore?{' '}
                                <Link to="/signin" className="font-bold text-primary-600 hover:text-primary-700 uppercase tracking-widest text-xs ml-1 hover:underline">
                                    Create an account
                                </Link>
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default LoginPage;