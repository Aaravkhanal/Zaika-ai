import { ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';

import Link from 'next/link';

interface ZaikaAiLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
}

export default function ZaikaAiLogo({ size = 'lg', className = '', href = '/dashboard' }: ZaikaAiLogoProps) {
  const sizes = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-6xl'
  };

  const iconSizes = {
    sm: 28,
    md: 40,
    lg: 60
  };

  return (
    <Link href={href}>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className={`font-black ${sizes[size]} tracking-tighter flex items-center gap-2 text-zaika-navy cursor-pointer ${className}`} 
        suppressHydrationWarning
      >
        <motion.div
          animate={{ rotate: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        >
          <ChefHat size={iconSizes[size]} className="inline-block text-[#c9951a]" strokeWidth={2.5} />
        </motion.div>
        <span>Zaika-<span className="text-zaika-primary">Ai</span></span>
      </motion.div>
    </Link>
  );
}