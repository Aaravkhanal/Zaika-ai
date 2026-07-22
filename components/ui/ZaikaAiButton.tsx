import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ZaikaAiButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: LucideIcon;
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}

export default function ZaikaAiButton({
  children,
  onClick,
  variant = 'primary',
  icon: Icon,
  disabled,
  type = 'button',
  className = ''
}: ZaikaAiButtonProps) {
  const variants = {
    primary: 'bg-zaika-primary text-white border-2 border-transparent hover:bg-red-600',
    secondary: 'bg-white text-zaika-navy border-2 border-zaika-border hover:bg-gray-50 hover:border-gray-300',
    danger: 'bg-red-100 text-red-600 border-2 border-transparent hover:bg-red-200'
  };
  
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </motion.button>
  );
}