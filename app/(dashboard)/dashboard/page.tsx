'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Search,
  Utensils,
  Globe,
  Calendar,
  Wand2,
  Mic,
  Camera,
  ArrowRight,
  Heart,
  Clock,
  Flame,
} from 'lucide-react';
import { readyRecipes } from '@/lib/ready-recipes';
import Image from 'next/image';

export default function HomeDashboard() {
  const { data: session } = useSession();
  
  const greetingName = session?.user?.name?.split(' ')[0] || 'Chef';

  const bentoCards = [
    { 
      title: 'Cook with Ingredients', 
      subtitle: 'Turn leftover fridge items into recipes',
      icon: Utensils, 
      href: '/generate', 
      color: 'bg-red-100 text-red-500',
      glow: 'bg-red-200',
    },
    { 
      title: 'Discover Dishes', 
      subtitle: 'Explore trending global cuisines',
      icon: Globe, 
      href: '/discover', 
      color: 'bg-yellow-100 text-amber-600',
      glow: 'bg-yellow-200',
    },
    { 
      title: 'Plan a Meal', 
      subtitle: 'Weekly meal prep & automatic shopping lists',
      icon: Calendar, 
      href: '/batch', 
      color: 'bg-green-100 text-green-600',
      glow: 'bg-green-200',
    },
    { 
      title: 'Flavor Rescue', 
      subtitle: 'Fix over-salted, burnt, or spicy dishes fast',
      icon: Wand2, 
      href: '/flavor-rescue', 
      color: 'bg-blue-100 text-blue-600',
      glow: 'bg-blue-200',
    },
  ];

  const quickPrompts = [
    { label: '⚡ < 15 Min Meals', action: 'Quick 15 min meals' },
    { label: '🥦 High Protein', action: 'High protein dinner ideas' },
    { label: '🛟 Flavor Rescue', action: 'How to fix too much salt' },
    { label: '🍳 Fridge Dump', action: 'I have eggs, cheese, and bread' },
  ];

  // Pick the first 6 recipes for recommendations
  const forYou = readyRecipes.slice(0, 6);

  const handleOpenAIChat = (prompt?: string) => {
    window.dispatchEvent(new CustomEvent('open-ai-chat', { detail: prompt }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24 relative">
      
      {/* 1. Hero & Smart Prompt Bar */}
      <section className="pt-6 md:pt-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-3xl md:text-5xl font-black text-zaika-navy mb-2 tracking-tight">
            Welcome back, {greetingName} 👋
          </h1>
          <p className="text-lg md:text-xl text-gray-500 font-medium mb-8">What sounds good today?</p>
          
          {/* Main Search/Prompt Input */}
          <div className="relative group max-w-4xl shadow-xl shadow-gray-200/50 rounded-2xl transition-all hover:shadow-2xl hover:shadow-zaika-primary/10">
            {/* Search icon — perfectly centered */}
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-zaika-primary transition-colors duration-200" />
            </div>
            
            <input
              type="text"
              className="block w-full pl-14 pr-4 py-4 md:py-5 border border-gray-200 bg-white rounded-2xl text-base text-zaika-navy placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-zaika-primary/15 focus:border-zaika-primary/60 transition-all duration-200"
              placeholder="I have eggs, tomatoes, and cheese..."
            />
            
            {/* Right-side action buttons — all perfectly vertically centered */}
            <div className="absolute inset-y-0 right-2 flex items-center gap-1.5">
              {/* Mic button */}
              <button
                aria-label="Voice input"
                className="hidden md:flex w-9 h-9 items-center justify-center text-gray-400 hover:text-zaika-navy hover:bg-gray-100 rounded-xl transition-all duration-200"
              >
                <Mic size={18} />
              </button>
              {/* Camera button */}
              <button
                aria-label="Image input"
                className="hidden md:flex w-9 h-9 items-center justify-center text-gray-400 hover:text-zaika-navy hover:bg-gray-100 rounded-xl transition-all duration-200"
              >
                <Camera size={18} />
              </button>
              
              {/* Divider */}
              <div className="hidden md:block w-px h-5 bg-gray-200 mx-1" />
              
              {/* Ask Zaika CTA */}
              <button 
                onClick={() => handleOpenAIChat()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zaika-primary text-white font-bold shadow-md shadow-zaika-primary/20 hover:bg-orange-500 hover:shadow-lg hover:shadow-zaika-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span className="hidden sm:block text-sm">Ask Zaika</span>
                <Sparkles size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar mt-4 pb-2 px-0.5">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleOpenAIChat(prompt.action)}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-600 hover:border-zaika-primary hover:text-zaika-primary hover:bg-red-50 active:scale-95 transition-all duration-150 shadow-sm flex-shrink-0 cursor-pointer"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. Core Feature Bento Grid */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bentoCards.map((card, idx) => (
            <Link key={idx} href={card.href}>
              <motion.div 
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="bg-white p-6 md:p-7 rounded-2xl shadow-subtle hover:shadow-subtle-hover border border-zaika-border transition-shadow flex items-start gap-5 group cursor-pointer h-full relative overflow-hidden"
              >
                {/* Decorative background glow */}
                <div className={`absolute -right-6 -top-6 w-28 h-28 rounded-full blur-3xl opacity-30 transition-opacity duration-300 group-hover:opacity-50 ${card.glow}`} />
                
                <div className={`p-3.5 rounded-xl ${card.color} shrink-0 group-hover:scale-110 transition-transform duration-200 shadow-sm`}>
                  <card.icon size={24} strokeWidth={2} />
                </div>
                <div className="flex flex-col justify-center relative z-10">
                  <h3 className="font-bold text-lg text-zaika-navy mb-1 leading-snug">{card.title}</h3>
                  <p className="text-gray-500 text-sm font-medium leading-snug">{card.subtitle}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. For You - Recipe Recommendations */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-black text-zaika-navy flex items-center gap-2">
              For You <span className="text-zaika-primary">✨</span>
            </h2>
            <p className="text-gray-500 text-sm font-medium mt-0.5">Personalized daily recommendations</p>
          </div>
          <Link
            href="/discover"
            className="hidden sm:flex text-zaika-primary font-bold text-sm hover:bg-red-50 px-4 py-2 rounded-full transition-colors items-center gap-1.5 cursor-pointer"
          >
            See all <ArrowRight size={14} />
          </Link>
        </div>
        
        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto pb-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:overflow-visible sm:pb-0 no-scrollbar snap-x snap-mandatory">
          {forYou.map((recipe, idx) => (
            <Link key={idx} href="/discover" className="shrink-0 w-[260px] sm:w-auto snap-center group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-subtle hover:shadow-subtle-hover border border-zaika-border transition-all duration-300 group-hover:-translate-y-1 cursor-pointer h-full flex flex-col">
                
                {/* Image */}
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-zaika-navy text-xs font-bold rounded-lg shadow-sm">
                      {recipe.category}
                    </span>
                  </div>
                  
                  {/* Heart */}
                  <button
                    aria-label="Save recipe"
                    className="absolute top-3 right-3 w-8 h-8 bg-white/70 backdrop-blur-md rounded-full text-gray-500 hover:text-red-500 hover:bg-white hover:scale-110 flex items-center justify-center transition-all duration-200 shadow-sm"
                  >
                    <Heart size={14} strokeWidth={2.5} />
                  </button>
                </div>
                
                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-base text-zaika-navy mb-3 line-clamp-2 leading-snug group-hover:text-zaika-primary transition-colors duration-200">
                    {recipe.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mt-auto text-xs font-semibold text-gray-500">
                    <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      <Clock size={12} className="text-blue-500" /> {recipe.time}
                    </span>
                    <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      <Flame size={12} className="text-orange-500" /> {recipe.macros.calories} cal
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
