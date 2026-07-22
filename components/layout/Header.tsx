'use client';

import { signOut, useSession } from 'next-auth/react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import ZaikaAiLogo from '../ui/ZaikaAiLogo';
import { Search, Sparkles, User, Settings, LogOut } from 'lucide-react';
import { getAvatarDisplay } from '@/lib/avatars';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    avatar?: string | null;
  };
}

export default function Header({ user: initialUser }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const user = {
    ...initialUser,
    ...session?.user,
  };

  const avatarDisplay = getAvatarDisplay(user);

  const desktopNav = [
    { name: 'Home', href: '/dashboard' },
    { name: 'Cook', href: '/generate' },
    { name: 'Discover', href: '/discover' },
    { name: 'Kitchen', href: '/cookbook' },
    { name: 'Plan', href: '/batch' },
    { name: 'Shop', href: '/shopping-list' },
  ];

  return (
    <header className="bg-zaika-surface border-b border-zaika-border sticky top-0 z-40 shadow-subtle" suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center h-16 sm:h-20">
        
        {/* LEFT: Logo */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <ZaikaAiLogo size="sm" />
        </div>

        {/* CENTER: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
          {desktopNav.map(({ href, name }) => {
            const isActive = pathname === href || (href === '/cookbook' && pathname.includes('/shopping-list'));
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-lg text-sm lg:text-base font-semibold transition-all ${
                  isActive 
                    ? 'text-zaika-primary bg-red-50' 
                    : 'text-gray-600 hover:text-zaika-navy hover:bg-gray-50'
                }`}
              >
                {name}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Global Search (Hidden on small mobile) */}
          <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full text-gray-500 hover:bg-gray-100 hover:text-zaika-navy transition-colors">
            <Search size={20} />
          </button>

          {/* AI Sous Chef Button (Desktop only, mobile has it in bottom nav) */}
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-zaika-accent text-zaika-navy font-bold shadow-sleek hover:shadow-sleek-hover hover:-translate-y-0.5 transition-all"
          >
            <Sparkles size={18} />
            <span className="hidden lg:block">Zaika AI</span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-transparent hover:border-zaika-border shadow-sm flex items-center justify-center overflow-hidden bg-gray-100 transition-all focus:outline-none focus:ring-2 focus:ring-zaika-primary focus:ring-offset-2"
            >
              {avatarDisplay.type === 'image' && (
                <img
                  src={avatarDisplay.value}
                  alt={user.name || 'User'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
              {avatarDisplay.type === 'initial' && (
                <span className="font-bold text-zaika-navy text-sm sm:text-base">{avatarDisplay.value}</span>
              )}
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsProfileOpen(false)} 
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-zaika-surface rounded-2xl shadow-xl border border-zaika-border z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-zaika-border bg-gray-50">
                      <p className="font-bold text-zaika-navy truncate">{user.name || 'Chef'}</p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{user.email}</p>
                    </div>
                    <div className="p-2 space-y-1">
                      <Link 
                        href="/profile" 
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-zaika-navy rounded-xl transition-colors font-medium"
                      >
                        <User size={16} /> Profile & Settings
                      </Link>
                      <Link 
                        href="/flavor-rescue" 
                        onClick={() => setIsProfileOpen(false)}
                        className="flex md:hidden items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-zaika-navy rounded-xl transition-colors font-medium"
                      >
                        <Settings size={16} /> Flavor Rescue
                      </Link>
                      <button
                        onClick={() => signOut({ callbackUrl: '/login' })}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zaika-primary hover:bg-red-50 rounded-xl transition-colors font-medium"
                      >
                        <LogOut size={16} /> Log out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}