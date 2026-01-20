import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import { CheckCircle2, Mail, Lock, Chrome, Github } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleLogin = () => {
        window.location.href = 'http://localhost:3000/api/auth/google';
    };

    const handleGithubLogin = () => {
        window.location.href = 'http://localhost:3000/api/auth/github';
    };

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => setIsLoading(false), 2000);
    };

    const features = [
        "AI-powered job matching",
        "Permission-based, no auto-apply",
        "Track all your applications"
    ];

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-brand-dark">
            {/* Background Orbs */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="blob top-[-10%] left-[-10%] bg-brand-indigo/20"
            />
            <motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.5, 1]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="blob bottom-[-10%] right-[-10%] bg-brand-cyan/20"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="blob top-[40%] right-[20%] bg-brand-purple/20"
            />

            <GlassCard className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-0 p-0 overflow-hidden border-white/5" hover={false}>
                {/* Left Side: Branding */}
                <div className="p-8 md:p-12 relative overflow-hidden flex flex-col justify-center bg-gradient-to-br from-brand-indigo/20 via-brand-purple/20 to-transparent">
                    <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm -z-10" />

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-indigo to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-indigo/30">
                                <span className="text-white text-2xl font-bold">A</span>
                            </div>
                            <span className="text-3xl font-bold tracking-tight text-white">ApplyZen</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            AI-assisted applications <br />
                            <span className="animated-gradient-text italic">without losing control.</span>
                        </h1>

                        <div className="space-y-4 mb-12">
                            {features.map((feature, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    key={feature}
                                    className="flex items-center gap-3 text-slate-300"
                                >
                                    <div className="w-6 h-6 rounded-full bg-brand-indigo/20 flex items-center justify-center">
                                        <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                                    </div>
                                    <span className="text-lg">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Abstract graphic */}
                    <div className="mt-auto opacity-50">
                        <div className="h-1 w-24 bg-gradient-to-r from-brand-indigo to-transparent rounded-full mb-2" />
                        <div className="h-1 w-16 bg-gradient-to-r from-brand-purple to-transparent rounded-full" />
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="p-8 md:p-12 bg-white/5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
                        <p className="text-slate-400 mb-8">Secure access to your career dashboard.</p>

                        <form onSubmit={handleEmailLogin} className="space-y-4 mb-8">
                            <GlassInput
                                label="Email Address"
                                placeholder="name@example.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={<Mail className="w-5 h-5" />}
                                required
                            />
                            <GlassInput
                                label="Password"
                                placeholder="••••••••"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                icon={<Lock className="w-5 h-5" />}
                                required
                            />
                            <div className="text-right">
                                <button type="button" className="text-sm text-brand-cyan hover:text-brand-indigo transition-colors">
                                    Forgot password?
                                </button>
                            </div>
                            <AnimatedButton
                                type="submit"
                                fullWidth
                                isLoading={isLoading}
                            >
                                {isLoading ? 'Signing in...' : 'Sign In'}
                            </AnimatedButton>
                        </form>

                        <div className="relative mb-8 text-center">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10"></div>
                            </div>
                            <span className="relative px-4 text-xs uppercase tracking-widest text-slate-500 bg-[#0a0f25] inline-block">
                                Or continue with
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <AnimatedButton
                                variant="secondary"
                                onClick={handleGoogleLogin}
                                className="bg-white text-slate-900 border-none hover:bg-slate-100"
                            >
                                <Chrome className="w-5 h-5" />
                                Google
                            </AnimatedButton>
                            <AnimatedButton
                                variant="secondary"
                                onClick={handleGithubLogin}
                                className="bg-slate-900 text-white border-white/10"
                            >
                                <Github className="w-5 h-5" />
                                GitHub
                            </AnimatedButton>
                        </div>

                        <p className="mt-8 text-center text-slate-400 text-sm">
                            Don't have an account? <button className="text-brand-purple font-semibold hover:underline">Create Account</button>
                        </p>
                    </motion.div>
                </div>
            </GlassCard>
        </div>
    );
};

export default Login;
