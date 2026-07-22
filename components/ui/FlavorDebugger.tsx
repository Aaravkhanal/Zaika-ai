'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AlertTriangle,
    CheckCircle2,
    RotateCcw,
    Sparkles,
    Soup,
    Utensils,
    X,
    Info,
    Stethoscope,
    ArrowRight
} from 'lucide-react';

interface ToastItem {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

function useToast() {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
    }, []);

    const removeToast = useCallback((id: number) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    return { toasts, showToast, removeToast };
}

function Toast({ message, type = 'success', onClose, duration = 3000 }: { message: string, type?: 'success' | 'error' | 'info', onClose: () => void, duration?: number }) {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const styles = {
        success: 'bg-green-500 border-green-600',
        error: 'bg-red-500 border-red-700',
        info: 'bg-zaika-primary border-red-600'
    };

    const icons = {
        success: CheckCircle2,
        error: AlertTriangle,
        info: Info
    };

    const Icon = icons[type];

    return (
        <div className={`fixed top-6 right-6 z-50 ${styles[type]} rounded-2xl shadow-subtle border border-white/20 p-4 min-w-[300px] max-w-md animate-slide-in text-white`}>
            <div className="flex items-start gap-3">
                <Icon className="text-white flex-shrink-0" size={24} />
                <p className="font-bold flex-1">{message}</p>
                <button onClick={onClose} className="hover:opacity-70 transition-opacity">
                    <X size={20} />
                </button>
            </div>
        </div>
    );
}

const SYMPTOMS = [
    { id: 'salty', label: 'Too Salty', icon: '🧂', desc: 'Sodium overload', color: 'bg-blue-50 border-blue-200 text-blue-700' },
    { id: 'acidic', label: 'Too Sour', icon: '🍋', desc: 'Mouth puckering', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
    { id: 'spicy', label: 'Too Spicy', icon: '🔥', desc: 'Mouth on fire', color: 'bg-red-50 border-red-200 text-red-700' },
    { id: 'sweet', label: 'Too Sweet', icon: '🍬', desc: 'Sugar rush', color: 'bg-pink-50 border-pink-200 text-pink-700' },
    { id: 'bland', label: 'Bland', icon: '😶', desc: 'Missing flavor', color: 'bg-gray-50 border-gray-200 text-gray-700' },
    { id: 'burnt', label: 'Burnt', icon: '⚫', desc: 'Oops moment', color: 'bg-orange-50 border-orange-200 text-orange-700' },
];

export default function FlavorDebugger() {
    const [dishName, setDishName] = useState('');
    const [additionalContext, setAdditionalContext] = useState('');
    const [selectedError, setSelectedError] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'scanning' | 'patched'>('idle');
    const [result, setResult] = useState<{ diagnosis: string; fix_title: string; instruction: string } | null>(null);
    const resultRef = useRef<HTMLDivElement>(null);
    const { showToast, toasts, removeToast } = useToast();

    const validateContent = async (text: string): Promise<{ valid: boolean; reason?: string }> => {
        try {
            const res = await fetch('/api/validate-content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text }),
            });
            return await res.json();
        } catch (e) {
            return { valid: true };
        }
    };

    const handleDebug = async () => {
        if (!dishName || !selectedError) {
            showToast('Please fill in all fields', 'error');
            return;
        }

        setStatus('scanning');

        const checks = [validateContent(dishName)];
        if (additionalContext) checks.push(validateContent(additionalContext));

        const results = await Promise.all(checks);
        const invalid = results.find(r => !r.valid);

        if (invalid) {
            showToast(invalid.reason || 'Please write properly.', 'error');
            setStatus('idle');
            return;
        }

        setResult(null);

        try {
            const res = await fetch('/api/debug-dish', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    dish: dishName,
                    issue: selectedError,
                    context: additionalContext || undefined
                }),
            });

            const data = await res.json();

            if (res.ok) {
                setResult(data);
                setStatus('patched');
                showToast('Fix calculated successfully!', 'success');
                setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
            } else {
                showToast(data.error || 'Failed to calculate fix', 'error');
                setStatus('idle');
            }
        } catch (err) {
            showToast('Connection failed. Please try again.', 'error');
            setStatus('idle');
        }
    };

    const reset = () => {
        setStatus('idle');
        setDishName('');
        setAdditionalContext('');
        setSelectedError(null);
        setResult(null);
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemAnim = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto pb-24 space-y-12">
            {toasts.map(toast => (
                <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
            ))}

            {/* Header */}
            <motion.div variants={itemAnim} className="pt-8">
                <div className="flex items-center gap-3 mb-2">
                    <Stethoscope className="text-zaika-primary" size={32} />
                    <h1 className="text-3xl md:text-5xl font-black text-zaika-navy tracking-tight">Flavor Rescue</h1>
                </div>
                <p className="text-xl text-gray-500 font-medium">
                    Did you add too much salt? Is it too spicy? Don't panic. We'll fix it.
                </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Sidebar */}
                <motion.div variants={itemAnim} className="lg:col-span-1">
                    <div className="bg-white rounded-3xl shadow-sm border border-zaika-border p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-zaika-navy mb-6 flex items-center gap-2">
                            <Soup className="text-zaika-primary" size={20} />
                            Dish Details
                        </h2>

                        <div className={`mb-6 transition-all duration-300 ${status !== 'idle' ? 'opacity-50 pointer-events-none' : ''}`}>
                            <label className="block text-sm font-bold text-zaika-navy mb-2">What dish are we saving?</label>
                            <input
                                type="text"
                                value={dishName}
                                onChange={(e) => setDishName(e.target.value)}
                                placeholder="e.g. Chicken Curry"
                                className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary mb-4 font-medium text-zaika-navy placeholder:text-gray-400"
                            />
                        </div>

                        <div className={`mb-6 transition-all duration-300 ${status !== 'idle' ? 'opacity-50 pointer-events-none' : ''}`}>
                            <label className="block text-sm font-bold text-zaika-navy mb-2">Additional context (optional)</label>
                            <textarea
                                value={additionalContext}
                                onChange={(e) => setAdditionalContext(e.target.value)}
                                placeholder="What went wrong?"
                                rows={4}
                                className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary mb-4 font-medium text-zaika-navy placeholder:text-gray-400 resize-none"
                            />
                            <p className="text-xs text-gray-500 mt-1">💡 More details = better fix!</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side */}
                <motion.div variants={itemAnim} className="lg:col-span-2 space-y-6">
                    <div className={`bg-white rounded-3xl shadow-sm border border-zaika-border p-6 md:p-8 transition-all duration-300 ${status !== 'idle' ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h3 className="text-xl font-bold text-zaika-navy mb-6 flex items-center gap-2">
                            <AlertTriangle size={24} className="text-orange-500" />
                            What's the problem?
                        </h3>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {SYMPTOMS.map((sym) => (
                                <button
                                    key={sym.id}
                                    onClick={() => setSelectedError(sym.id)}
                                    className={`relative p-4 border rounded-2xl text-left transition-all duration-200 group flex flex-col items-start ${
                                        selectedError === sym.id
                                            ? `${sym.color} shadow-sm border-transparent`
                                            : 'bg-white border-zaika-border hover:border-zaika-primary hover:shadow-subtle'
                                    }`}
                                >
                                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform origin-left">{sym.icon}</div>
                                    <div className="font-bold text-sm text-zaika-navy leading-tight">{sym.label}</div>
                                    <div className="text-xs text-gray-500 mt-1">{sym.desc}</div>

                                    {selectedError === sym.id && (
                                        <div className="absolute top-3 right-3 text-current opacity-80">
                                            <CheckCircle2 size={18} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>

                        {status === 'idle' && (
                            <button
                                onClick={handleDebug}
                                disabled={!dishName || !selectedError}
                                className="w-full mt-8 py-4 bg-zaika-primary text-white text-lg font-bold rounded-xl hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center justify-center gap-2"
                            >
                                <Sparkles size={20} />
                                Calculate Fix
                                <ArrowRight size={20} />
                            </button>
                        )}

                        {status === 'scanning' && (
                            <div className="mt-8 py-12 flex flex-col items-center justify-center text-center bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                                <div className="w-12 h-12 border-4 border-gray-200 border-t-zaika-primary rounded-full animate-spin mb-4"></div>
                                <h3 className="text-xl font-bold text-zaika-navy">Analyzing Chemistry...</h3>
                                <p className="text-gray-500 mt-1">Consulting the flavor matrix</p>
                            </div>
                        )}
                    </div>

                    <AnimatePresence>
                        {status === 'patched' && result && (
                            <motion.div
                                ref={resultRef}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="bg-white rounded-3xl shadow-sm border border-zaika-border overflow-hidden"
                            >
                                <div className="bg-green-500 p-6">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 size={32} className="text-white" />
                                        <div>
                                            <p className="font-black text-2xl text-white">FIX CALCULATED!</p>
                                            <p className="text-green-50 text-sm font-medium">Ready to rescue your dish</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 md:p-8 space-y-8">
                                    <div className="border-l-4 border-zaika-accent bg-orange-50 p-5 rounded-r-2xl">
                                        <h4 className="text-zaika-accent font-bold uppercase text-xs tracking-wider mb-2 flex items-center gap-2">
                                            <Stethoscope size={16} /> Diagnosis
                                        </h4>
                                        <p className="text-lg font-medium text-zaika-navy italic leading-relaxed">
                                            "{result.diagnosis}"
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-zaika-primary font-bold uppercase text-xs tracking-wider mb-3 flex items-center gap-2">
                                            <Sparkles size={16} /> The Fix
                                        </h4>
                                        <h3 className="text-2xl font-black text-zaika-navy">
                                            {result.fix_title}
                                        </h3>
                                    </div>

                                    <div className="bg-gray-50 rounded-2xl p-6 border border-zaika-border">
                                        <h4 className="text-gray-500 font-bold uppercase text-xs tracking-wider mb-3 flex items-center gap-2">
                                            <Utensils size={16} /> Instructions
                                        </h4>
                                        <p className="text-base text-zaika-navy leading-relaxed">
                                            {result.instruction}
                                        </p>
                                    </div>

                                    <button
                                        onClick={reset}
                                        className="w-full py-4 bg-gray-100 text-zaika-navy font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                                    >
                                        <RotateCcw size={18} /> Rescue Another Dish
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </motion.div>
    );
}