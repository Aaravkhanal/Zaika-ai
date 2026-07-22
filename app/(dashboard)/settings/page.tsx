'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Building2, 
    CreditCard, 
    Plug, 
    Users, 
    Settings, 
    CheckCircle2, 
    Zap, 
    Plus,
    Lock,
    Shield,
    Bot
} from 'lucide-react';
import { useSession } from 'next-auth/react';

export default function SettingsPage() {
    const { data: session } = useSession();
    const [activeTab, setActiveTab] = useState<'general' | 'team' | 'billing' | 'plugins'>('billing');

    const tabs = [
        { id: 'general', label: 'General', icon: Settings },
        { id: 'team', label: 'Team', icon: Users },
        { id: 'billing', label: 'Billing', icon: CreditCard },
        { id: 'plugins', label: 'Plugins', icon: Plug },
    ] as const;

    const variants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-24 p-4 md:p-6">
            <div className="mb-8">
                <h1 className="text-3xl md:text-5xl font-black text-zaika-navy mb-2 tracking-tight flex items-center gap-3">
                    <Building2 className="text-zaika-primary" size={36} />
                    WORKSPACE SETTINGS
                </h1>
                <p className="text-gray-500 font-medium">Manage your organization, billing, and integrations.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 flex-shrink-0">
                    <nav className="space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                                    activeTab === tab.id
                                        ? 'bg-zaika-primary text-white shadow-brutal-sm'
                                        : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                <tab.icon size={20} />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white rounded-3xl shadow-sm border border-zaika-border p-6 md:p-8 min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            variants={variants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ duration: 0.2 }}
                        >
                            {/* BILLING TAB */}
                            {activeTab === 'billing' && (
                                <div className="space-y-8">
                                    <div>
                                        <h2 className="text-2xl font-black text-zaika-navy mb-1">Subscription & Billing</h2>
                                        <p className="text-gray-500 text-sm">Manage your Zaika AI tokens and plan limits.</p>
                                    </div>
                                    
                                    <div className="p-6 bg-gradient-to-br from-gray-900 to-zaika-navy text-white rounded-2xl shadow-xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                            <Zap size={120} />
                                        </div>
                                        <div className="relative z-10">
                                            <div className="inline-block px-3 py-1 bg-zaika-primary/20 text-zaika-primary font-black text-xs rounded-full mb-4 border border-zaika-primary/30 uppercase tracking-wider">
                                                Current Plan
                                            </div>
                                            <h3 className="text-3xl font-black mb-2 flex items-center gap-2">
                                                ENTERPRISE PRO
                                                <CheckCircle2 className="text-green-400" size={24} />
                                            </h3>
                                            <p className="text-gray-300 font-medium mb-6">Unlimited multi-agent generations, API access, and SSO.</p>
                                            
                                            <div className="flex items-center gap-4">
                                                <button className="px-6 py-3 bg-zaika-primary text-white font-bold rounded-xl hover:bg-zaika-primary/90 transition-colors shadow-lg">
                                                    Manage Subscription
                                                </button>
                                                <button className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors">
                                                    View Invoices
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-6 border border-zaika-border rounded-2xl bg-gray-50">
                                            <h4 className="font-black text-zaika-navy mb-2 flex items-center gap-2">
                                                <Bot className="text-zaika-primary" size={20} />
                                                AI Token Usage
                                            </h4>
                                            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                                                <div className="bg-zaika-primary h-3 rounded-full" style={{ width: '45%' }}></div>
                                            </div>
                                            <p className="text-xs font-bold text-gray-500 text-right">4.5M / 10M Tokens Used</p>
                                        </div>
                                        <div className="p-6 border border-zaika-border rounded-2xl bg-gray-50">
                                            <h4 className="font-black text-zaika-navy mb-2 flex items-center gap-2">
                                                <Users className="text-blue-500" size={20} />
                                                Seat Usage
                                            </h4>
                                            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                                                <div className="bg-blue-500 h-3 rounded-full" style={{ width: '25%' }}></div>
                                            </div>
                                            <p className="text-xs font-bold text-gray-500 text-right">5 / 20 Seats Active</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* TEAM TAB */}
                            {activeTab === 'team' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h2 className="text-2xl font-black text-zaika-navy mb-1">Workspace Members</h2>
                                            <p className="text-gray-500 text-sm">Manage who has access to this workspace.</p>
                                        </div>
                                        <button className="px-4 py-2 bg-zaika-primary text-white font-bold rounded-xl shadow-sm hover:shadow-md flex items-center gap-2">
                                            <Plus size={18} /> Invite Member
                                        </button>
                                    </div>
                                    
                                    <div className="border border-zaika-border rounded-2xl overflow-hidden">
                                        <div className="p-4 flex items-center justify-between border-b border-zaika-border hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-zaika-navy text-white flex items-center justify-center font-bold">
                                                    {session?.user?.name?.charAt(0) || 'U'}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-zaika-navy">{session?.user?.name || 'Current User'}</p>
                                                    <p className="text-xs text-gray-500">{session?.user?.email}</p>
                                                </div>
                                            </div>
                                            <div className="px-3 py-1 bg-green-100 text-green-700 font-bold text-xs rounded-full border border-green-200 flex items-center gap-1">
                                                <Shield size={12} /> OWNER
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 text-blue-800 text-sm">
                                        <Lock className="flex-shrink-0 mt-0.5" size={16} />
                                        <p><strong>Role-Based Access Control (RBAC)</strong> is active. Only Owners and Admins can invite new members or change billing settings.</p>
                                    </div>
                                </div>
                            )}

                            {/* PLUGINS TAB */}
                            {activeTab === 'plugins' && (
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-2xl font-black text-zaika-navy mb-1">Plugin Marketplace</h2>
                                        <p className="text-gray-500 text-sm">Connect Zaika AI to your favorite external services.</p>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Plugin Card */}
                                        <div className="border border-zaika-border rounded-2xl p-6 bg-white hover:border-zaika-primary transition-all group shadow-sm hover:shadow-md relative overflow-hidden">
                                            <div className="absolute top-4 right-4">
                                                <div className="w-12 h-6 bg-green-500 rounded-full flex items-center p-1 cursor-pointer">
                                                    <div className="w-4 h-4 bg-white rounded-full translate-x-6 transition-transform shadow-sm" />
                                                </div>
                                            </div>
                                            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
                                                <span className="font-black text-xl">🥕</span>
                                            </div>
                                            <h3 className="font-black text-zaika-navy text-lg mb-1">Instacart Sync</h3>
                                            <p className="text-sm text-gray-500 font-medium mb-4">Automatically push generated meal prep grocery lists directly to your Instacart cart.</p>
                                            <p className="text-xs font-bold text-green-600 flex items-center gap-1">
                                                <CheckCircle2 size={12} /> Active & Syncing
                                            </p>
                                        </div>

                                        {/* Plugin Card */}
                                        <div className="border border-zaika-border rounded-2xl p-6 bg-white hover:border-zaika-primary transition-all group shadow-sm hover:shadow-md relative overflow-hidden">
                                            <div className="absolute top-4 right-4">
                                                <div className="w-12 h-6 bg-gray-200 rounded-full flex items-center p-1 cursor-pointer">
                                                    <div className="w-4 h-4 bg-white rounded-full transition-transform shadow-sm" />
                                                </div>
                                            </div>
                                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                                                <span className="font-black text-xl">💪</span>
                                            </div>
                                            <h3 className="font-black text-zaika-navy text-lg mb-1">MyFitnessPal</h3>
                                            <p className="text-sm text-gray-500 font-medium mb-4">Log generated daily meals and macros directly to your MyFitnessPal diary.</p>
                                            <p className="text-xs font-bold text-gray-400 flex items-center gap-1">
                                                Not connected
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* GENERAL TAB */}
                            {activeTab === 'general' && (
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-2xl font-black text-zaika-navy mb-1">Workspace Preferences</h2>
                                        <p className="text-gray-500 text-sm">General settings for your organization.</p>
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-zaika-navy mb-1">Workspace Name</label>
                                            <input type="text" defaultValue="Acme Meal Prep Co." className="w-full max-w-md px-4 py-3 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-zaika-navy mb-1">Default Cooking Level</label>
                                            <select className="w-full max-w-md px-4 py-3 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary">
                                                <option>Intermediate</option>
                                                <option>Advanced</option>
                                            </select>
                                        </div>
                                        <button className="px-6 py-3 bg-zaika-navy text-white font-bold rounded-xl hover:bg-black transition-colors">
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
