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
  MessageSquarePlus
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
      border: 'border-red-100'
    },
    { 
      title: 'Discover Dishes', 
      subtitle: 'Explore trending global cuisines',
      icon: Globe, 
      href: '/discover', 
      color: 'bg-yellow-100 text-zaika-primary',
      border: 'border-yellow-100'
    },
    { 
      title: 'Plan a Meal', 
      subtitle: 'Weekly meal prep & automatic shopping lists',
      icon: Calendar, 
      href: '/batch', 
      color: 'bg-green-100 text-green-500',
      border: 'border-green-100'
    },
    { 
      title: 'Flavor Rescue', 
      subtitle: 'Fix over-salted, burnt, or spicy dishes fast',
      icon: Wand2, 
      href: '/flavor-rescue', 
      color: 'bg-blue-100 text-blue-500',
      border: 'border-blue-100'
    },
  ];

  const quickPrompts = [
    { label: '⚡ < 15 Min Meals', action: 'Quick 15 min meals' },
    { label: '🥦 High Protein', action: 'High protein dinner ideas' },
    { label: '🛟 Flavor Rescue', action: 'How to fix too much salt' },
    { label: '🍳 Fridge Dump', action: 'I have eggs, cheese, and bread' },
  ];

  // Pick the first 6 recipes for recommendations to avoid SSR hydration mismatch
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
          <div className="relative group max-w-4xl shadow-xl shadow-gray-200/50 rounded-full transition-all hover:shadow-2xl hover:shadow-zaika-primary/10">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400 group-focus-within:text-zaika-primary transition-colors" />
            </div>
            
            <input
              type="text"
              className="block w-full pl-16 pr-36 md:pr-48 py-5 md:py-6 border-2 border-gray-100 bg-white rounded-full text-lg text-zaika-navy placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-zaika-primary/20 focus:border-zaika-primary transition-all"
              placeholder="I have eggs, tomatoes, and cheese..."
            />
            
            <div className="absolute inset-y-0 right-3 flex items-center gap-2">
              <button className="hidden md:flex p-2 text-gray-400 hover:text-zaika-navy transition-colors bg-gray-50 rounded-full">
                <Mic size={20} />
              </button>
              <button className="hidden md:flex p-2 text-gray-400 hover:text-zaika-navy transition-colors bg-gray-50 rounded-full mr-2">
                <Camera size={20} />
              </button>
              
              <button 
                onClick={() => handleOpenAIChat()}
                className="flex items-center gap-2 px-4 md:px-6 py-3 rounded-full bg-zaika-primary text-white font-bold shadow-md hover:bg-orange-500 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span className="hidden md:block">Ask Zaika</span>
                <Sparkles size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Quick Prompts - Horizontal Scroll */}
          <div className="flex gap-3 overflow-x-auto no-scrollbar mt-6 pb-2 px-1">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleOpenAIChat(prompt.action)}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-bold text-gray-600 hover:border-zaika-primary hover:text-zaika-primary hover:bg-yellow-50 transition-all shadow-sm flex-shrink-0"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. Core Feature Bento Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {bentoCards.map((card, idx) => (
            <Link key={idx} href={card.href}>
              <motion.div 
                whileHover={{ y: -4, scale: 1.01 }}
                className={`bg-white p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md border border-gray-100 transition-all flex items-start gap-5 group cursor-pointer h-full relative overflow-hidden`}
              >
                {/* Decorative background glow */}
                <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-3xl opacity-20 transition-all group-hover:opacity-40 ${card.color.split(' ')[0]}`}></div>
                
                <div className={`p-4 rounded-2xl ${card.color} ${card.border} border shrink-0 group-hover:scale-110 transition-transform shadow-sm`}>
                  <card.icon size={28} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center relative z-10">
                  <h3 className="font-black text-xl text-zaika-navy mb-1">{card.title}</h3>
                  <p className="text-gray-500 font-medium leading-snug">{card.subtitle}</p>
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
            <p className="text-gray-500 text-sm font-medium">Personalized daily recommendations</p>
          </div>
          <Link href="/discover" className="hidden sm:flex text-zaika-primary font-bold text-sm hover:bg-red-50 px-4 py-2 rounded-full transition-colors items-center gap-1">
            See all <ArrowRight size={16} />
          </Link>
        </div>
        
        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto pb-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:overflow-visible sm:pb-0 no-scrollbar snap-x snap-mandatory">
          {forYou.map((recipe, idx) => (
            <Link key={idx} href="/discover" className="shrink-0 w-[280px] sm:w-auto snap-center">
              <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all group cursor-pointer h-full flex flex-col relative">
                
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <Image src={recipe.image} alt={recipe.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-zaika-navy text-xs font-bold rounded-xl shadow-sm">
                      {recipe.category}
                    </span>
                  </div>
                  
                  {/* Favorite Toggle */}
                  <button className="absolute top-4 right-4 p-2.5 bg-white/50 backdrop-blur-md rounded-full text-gray-700 hover:text-red-500 hover:bg-white transition-all shadow-sm">
                    <Heart size={18} strokeWidth={2.5} />
                  </button>
                </div>
                
                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-black text-xl text-zaika-navy mb-3 line-clamp-2 leading-tight group-hover:text-zaika-primary transition-colors">{recipe.title}</h3>
                  
                  <div className="flex items-center gap-3 mt-auto text-xs font-bold text-gray-500">
                    <span className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
                      <Clock size={14} className="text-blue-500" /> {recipe.time}
                    </span>
                    <span className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
                      <Flame size={14} className="text-orange-500" /> {recipe.macros.calories} cal
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Floating Action Button (FAB) for AI */}
      <button 
        onClick={() => handleOpenAIChat()}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 w-14 h-14 bg-zaika-primary rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-orange-500 transition-all flex items-center justify-center text-white z-50 group"
      >
        <MessageSquarePlus size={24} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
      </button>

    </div>
  );
}
