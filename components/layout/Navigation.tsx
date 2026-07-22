'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Home,
  Utensils,
  Globe,
  Calendar,
  User,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '/dashboard', icon: Home },
    { label: 'Cook', href: '/generate', icon: Utensils },
    { label: 'Plan', href: '/batch', icon: Calendar },
    { label: 'Rescue', href: '/flavor-rescue', icon: Stethoscope },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <>
      {/* MOBILE NAVIGATION (Bottom) - Hidden on Desktop */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-zaika-surface border-t border-zaika-border z-50 safe-area-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.05)]" suppressHydrationWarning>
        <div className="flex justify-around items-center px-2 py-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href === '/cookbook' && pathname.includes('/shopping-list'));

            return (
              <Link
                key={href}
                href={href}
                className={`
                  flex flex-col items-center justify-center min-w-[64px] py-2 px-1 transition-all
                  ${isActive
                    ? 'text-zaika-primary font-bold'
                    : 'text-gray-400 hover:text-zaika-navy active:scale-95'
                  }
                `}
              >
                <div className="relative">
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-zaika-primary' : ''} />
                  {isActive && (
                    <motion.div
                      layoutId="mobileNavActiveIndicator"
                      className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-zaika-primary rounded-full"
                    />
                  )}
                </div>
                <span className={`text-[10px] mt-1 text-center leading-tight ${isActive ? 'font-bold' : 'font-medium'}`}>{label}</span>
              </Link>
            );
          })}
          
          {/* AI Sous Chef Floating Button for Mobile */}
          <button 
            className="flex flex-col items-center justify-center min-w-[64px] py-2 px-1 text-zaika-accent transition-all active:scale-95"
            onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
          >
            <div className="bg-zaika-accent text-zaika-navy p-2 rounded-full shadow-md mb-1 -mt-4 border-2 border-zaika-surface">
              <Sparkles size={20} strokeWidth={2.5} />
            </div>
            <span className="text-[10px] font-bold text-zaika-navy">Zaika AI</span>
          </button>
        </div>
      </nav>
    </>
  );
}