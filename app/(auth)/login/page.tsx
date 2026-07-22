'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Mail, Lock, ArrowLeft, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();

  const [loginMode, setLoginMode] = useState<'password' | 'otp'>('password');
  const [otpStep, setOtpStep] = useState<'email' | 'code'>('email');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    otp: ''
  });

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email) {
      setError('Please enter your email first.');
      return;
    }

    setError('');
    setMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/send-login-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send OTP');
      }

      setMessage(data.message || 'OTP sent successfully! (Check terminal if running locally)');
      setOtpStep('code');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const result = await signIn('otp', {
        email: formData.email,
        otp: formData.otp,
        redirect: false
      });

      if (result?.error) {
        setError('Invalid or expired OTP');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setError('Google OAuth is not configured. Please use the Magic Link (OTP) for local testing.');
  };

  const formVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 bg-[url('/noise.png')]">
      <div className="w-full max-w-5xl h-[800px] flex rounded-[2rem] overflow-hidden shadow-2xl m-4 bg-white/50 backdrop-blur-3xl border border-white/40">
        
        {/* Left Side: Animated Brand Splash */}
        <div className="hidden lg:flex w-1/2 bg-zaika-navy text-white flex-col justify-between p-12 relative overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-zaika-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-16"
            >
              <div className="w-12 h-12 bg-zaika-primary rounded-2xl flex items-center justify-center shadow-lg shadow-zaika-primary/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight">Zaika AI</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-5xl font-black leading-[1.1] tracking-tight mb-6">
                The intelligent operating system <br />
                <span className="text-zaika-primary">for your kitchen.</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-sm font-medium">
                Seamless meal prep, intelligent grocery lists, and autonomous smart-fridge connections.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative z-10 flex gap-4 mt-auto"
          >
            <div className="flex items-center gap-2 text-sm text-gray-400 font-bold">
              <ShieldCheck size={16} className="text-green-400" />
              Enterprise Security
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400 font-bold">
              <Zap size={16} className="text-zaika-primary" />
              Lightning Fast
            </div>
          </motion.div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center relative">
          
          <div className="max-w-md w-full mx-auto">
            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-3xl font-black text-zaika-navy mb-3">Welcome back.</h2>
              <p className="text-gray-500 font-medium">Sign in to your account to continue.</p>
            </div>

            {/* Mode Switcher */}
            {otpStep === 'email' && (
              <div className="flex p-1 bg-gray-100/80 backdrop-blur-sm rounded-2xl mb-8 border border-gray-200">
                <button
                  type="button"
                  onClick={() => { setLoginMode('password'); setError(''); setMessage(''); }}
                  className={`flex-1 py-2.5 font-bold text-sm rounded-xl transition-all ${
                    loginMode === 'password' 
                      ? 'bg-white text-zaika-navy shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Password
                </button>
                <button
                  type="button"
                  onClick={() => { setLoginMode('otp'); setError(''); setMessage(''); }}
                  className={`flex-1 py-2.5 font-bold text-sm rounded-xl transition-all ${
                    loginMode === 'otp' 
                      ? 'bg-white text-zaika-navy shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Email Code
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-medium text-sm border border-red-100"
                >
                  {error}
                </motion.div>
              )}

              {message && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 font-medium text-sm border border-green-100"
                >
                  {message}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {/* PASSWORD MODE */}
              {loginMode === 'password' && (
                <motion.form 
                  key="password"
                  variants={formVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onSubmit={handlePasswordSubmit} 
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary transition-all font-medium"
                        placeholder="chef@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Password
                      </label>
                      <Link href="/forgot-password" className="text-xs font-bold text-zaika-primary hover:text-zaika-navy transition-colors">
                        Forgot Password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary transition-all font-medium"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 bg-zaika-navy hover:bg-black text-white rounded-xl font-bold transition-all shadow-lg shadow-zaika-navy/20 flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {loading ? 'Authenticating...' : 'Sign In'}
                    {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                </motion.form>
              )}

              {/* OTP MODE */}
              {loginMode === 'otp' && (
                <motion.div 
                  key="otp"
                  variants={formVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-5"
                >
                  {otpStep === 'email' ? (
                    <form onSubmit={handleSendOTP} className="space-y-5">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary transition-all font-medium"
                            placeholder="chef@company.com"
                          />
                        </div>
                      </div>
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-4 bg-zaika-navy hover:bg-black text-white rounded-xl font-bold transition-all shadow-lg shadow-zaika-navy/20 flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                      >
                        {loading ? 'Sending Code...' : 'Send Magic Link'}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleOTPSubmit} className="space-y-5">
                      <button
                        type="button"
                        onClick={() => { setOtpStep('email'); setMessage(''); setError(''); setFormData({ ...formData, otp: '' }); }}
                        className="flex items-center text-sm font-bold text-gray-400 hover:text-zaika-navy transition-colors mb-4"
                      >
                        <ArrowLeft size={16} className="mr-1" />
                        Change Email
                      </button>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 text-center">
                          Enter 6-Digit Code
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={formData.otp}
                          onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                          className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary transition-all text-center text-3xl tracking-[0.75em] font-mono font-bold text-zaika-navy"
                          placeholder="------"
                        />
                      </div>
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-4 bg-zaika-primary hover:bg-orange-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-zaika-primary/20 flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
                      >
                        {loading ? 'Verifying...' : 'Verify & Sign In'}
                      </button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Or continue with</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Google Login */}
            <button
              onClick={handleGoogleLogin}
              className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>

            {/* Signup Link */}
            <p className="mt-8 text-center text-sm text-gray-500 font-medium">
              Don't have an account?{' '}
              <Link
                href="/signup"
                className="font-bold text-zaika-navy hover:text-zaika-primary transition-colors"
              >
                Create workspace
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
