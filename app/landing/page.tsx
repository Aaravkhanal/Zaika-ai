'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Utensils,
  Sparkles,
  Globe,
  Stethoscope,
  Calendar,
  ShoppingCart,
  Search,
  ArrowRight,
  Menu,
  X,
  ChefHat
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ZaikaAiLogo from '@/components/ui/ZaikaAiLogo';

// Custom SVGs for hand-drawn accents
const YellowUnderline = () => (
  <svg className="absolute -bottom-2 left-0 w-full h-4 text-zaika-accent" viewBox="0 0 100 20" preserveAspectRatio="none" fill="none">
    <path d="M5,15 Q40,5 95,12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const BlueLines = () => (
  <svg className="absolute -top-8 -right-4 w-12 h-12 text-blue-500" viewBox="0 0 50 50" fill="none">
    <path d="M10,40 Q15,20 30,10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M25,45 Q35,25 45,20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M5,25 Q15,15 20,5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const YellowLoop = () => (
  <svg className="absolute top-1 -right-10 w-8 h-8 text-zaika-accent" viewBox="0 0 50 50" fill="none">
    <path d="M10,25 C10,5 40,5 40,25 C40,45 20,40 25,15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    { icon: Sparkles, title: 'AI Recipe Generator', desc: 'Cook with what you have', color: 'text-zaika-primary bg-red-50' },
    { icon: Globe, title: 'Explore Global Cuisines', desc: '100+ cuisines to discover', color: 'text-green-600 bg-green-50' },
    { icon: Stethoscope, title: 'Flavor Rescue', desc: 'Fix any cooking mishap', color: 'text-blue-600 bg-blue-50' },
    { icon: Calendar, title: 'Smart Meal Planner', desc: 'Plan balanced meals', color: 'text-zaika-accent bg-yellow-50' },
    { icon: ShoppingCart, title: 'Smart Shopping List', desc: 'Never miss an ingredient', color: 'text-cyan-600 bg-cyan-50' },
  ];

  const cuisines = [
    { name: 'Italian', desc: 'Classic & Comforting', recipes: '120+', image: '/images/cuisines/italian_cuisine_1784615274087.png', color: 'bg-white' },
    { name: 'Japanese', desc: 'Fresh & Healthy', recipes: '95+', image: '/images/cuisines/japanese_cuisine_1784615287455.png', color: 'bg-white' },
    { name: 'Mexican', desc: 'Bold & Vibrant', recipes: '110+', image: '/images/cuisines/mexican_cuisine_1784615300415.png', color: 'bg-white' },
    { name: 'Indian', desc: 'Rich & Aromatic', recipes: '150+', image: '/images/cuisines/indian_cuisine_1784615313560.png', color: 'bg-red-50 border border-red-100' },
    { name: 'Mediterranean', desc: 'Light & Nourishing', recipes: '100+', image: '/images/cuisines/mediterranean_cuisine_1784615325368.png', color: 'bg-white' },
  ];

  return (
    <div className="min-h-screen bg-[#fafaf9] font-sans text-zaika-navy overflow-x-hidden selection:bg-zaika-primary selection:text-white">
      
      {/* Navigation */}
      <nav className="px-6 py-4 sticky top-0 z-50 bg-[#fafaf9]/90 backdrop-blur-md border-b border-transparent">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          <Link href="/" className="z-50">
            <ZaikaAiLogo size="md" className="font-black text-2xl" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8 font-bold text-sm text-gray-700">
            <div className="relative group">
              <Link href="/" className="text-zaika-primary">Home</Link>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-zaika-primary rounded-full"></div>
            </div>
            <Link href="/generate" className="hover:text-zaika-navy transition-colors">Cook</Link>
            <Link href="/discover" className="hover:text-zaika-navy transition-colors">Discover</Link>
            <Link href="/batch" className="hover:text-zaika-navy transition-colors">Plan</Link>
            <Link href="/cookbook" className="hover:text-zaika-navy transition-colors">My Kitchen</Link>
            <Link href="/flavor-rescue" className="flex items-center gap-2 hover:text-zaika-navy transition-colors">
              Flavor Rescue
              <span className="bg-zaika-primary text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-black">New</span>
            </Link>
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/login" className="px-6 py-2.5 font-bold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
              Log in
            </Link>
            <Link href="/signup" className="px-6 py-2.5 font-bold text-white bg-zaika-primary rounded-full shadow-md hover:shadow-lg hover:bg-red-600 transition-all">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-zaika-navy p-1 z-50 relative"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-zaika-border p-6 flex flex-col gap-4 shadow-xl z-40"
            >
              <Link href="/generate" className="text-lg font-bold text-gray-700">Cook</Link>
              <Link href="/discover" className="text-lg font-bold text-gray-700">Discover</Link>
              <Link href="/flavor-rescue" className="text-lg font-bold text-zaika-primary">Flavor Rescue</Link>
              <hr className="border-gray-100" />
              <Link href="/login" className="w-full text-center px-6 py-3 font-bold rounded-xl bg-gray-50 text-zaika-navy">Log In</Link>
              <Link href="/signup" className="w-full text-center px-6 py-3 font-bold rounded-xl bg-zaika-primary text-white shadow-sm">Get Started</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative">
          
          {/* Left Content */}
          <div className="z-10 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#c9951a] rounded-full font-bold mb-6 text-xs md:text-sm border border-[#f0dfb6]"
            >
              <Sparkles size={14} />
              <span>Your AI Cooking Companion</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[3.5rem] md:text-7xl lg:text-[6rem] font-black leading-[1.05] tracking-tight mb-6"
            >
              Cook <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-zaika-primary to-pink-500">
                Smarter.
                <BlueLines />
              </span><br />
              Eat <span className="relative text-[#34A853]">
                Happier.
                <YellowUnderline />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-500 font-medium mb-10 max-w-md leading-relaxed"
            >
              From what's in your kitchen to global flavors, Zaika-Ai helps you <span className="text-blue-500 font-bold border-b-2 border-blue-200">create magic</span> every day.
            </motion.p>

            {/* Interactive Search-like Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-[480px] mb-8"
            >
              <div className="flex items-center bg-white rounded-full p-1.5 shadow-md border border-gray-100 focus-within:ring-4 focus-within:ring-zaika-primary/20 focus-within:border-zaika-primary transition-all">
                <Search className="text-gray-400 ml-4 mr-2" size={20} strokeWidth={3} />
                <input 
                  type="text" 
                  placeholder="What do you want to cook today?" 
                  className="flex-1 bg-transparent py-3 px-2 outline-none text-zaika-navy font-medium placeholder:text-gray-400 text-sm md:text-base"
                />
                <Link href="/generate" className="w-12 h-12 bg-zaika-primary text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-sm shrink-0">
                  <ArrowRight size={20} strokeWidth={3} />
                </Link>
              </div>
            </motion.div>

            {/* Quick Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 font-bold text-xs"
            >
              <span className="text-gray-800 mr-1 text-sm font-black">Try:</span>
              <span className="px-4 py-2 bg-[#fff8e6] text-[#c9951a] rounded-full cursor-pointer hover:bg-yellow-100 transition-colors">Paneer recipes</span>
              <span className="px-4 py-2 bg-red-50 text-red-600 rounded-full cursor-pointer hover:bg-red-100 transition-colors">Quick dinner</span>
              <span className="px-4 py-2 bg-green-50 text-green-600 rounded-full cursor-pointer hover:bg-green-100 transition-colors">Healthy lunch</span>
              <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full cursor-pointer hover:bg-blue-100 transition-colors">Comfort food</span>
            </motion.div>
          </div>

          {/* Right Content - Visual Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative lg:h-[600px] flex items-center justify-center hidden md:flex"
          >
            {/* The Big Yellow Organic Blob */}
            <div className="absolute w-[450px] h-[550px] bg-zaika-accent rounded-[100px] rounded-tl-[200px] rounded-br-[250px] rotate-[-15deg] z-0 -right-10 top-0"></div>
            
            {/* Food Image */}
            <div className="relative w-[450px] h-[450px] rounded-full shadow-2xl border-[12px] border-[#fafaf9] z-10 overflow-hidden bg-gray-200">
               <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80" alt="Delicious Pasta" className="w-full h-full object-cover" />
            </div>
            
            {/* Tomato Decoration */}
            <div className="absolute bottom-20 right-[350px] w-14 h-14 rounded-full overflow-hidden shadow-lg z-20 border-4 border-[#fafaf9]">
                <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=150&q=80" alt="Tomato" className="w-full h-full object-cover" />
            </div>

            {/* Small Bowl Decoration */}
            <div className="absolute top-10 right-10 w-20 h-20 rounded-full overflow-hidden shadow-lg z-20 border-[6px] border-[#fafaf9]">
                <img src="https://images.unsplash.com/photo-1596647981504-20b1297593c1?auto=format&fit=crop&w=150&q=80" alt="Spices" className="w-full h-full object-cover" />
            </div>

            {/* Floating Element 1 - Suggestion */}
            <div className="absolute top-40 right-[-40px] bg-white rounded-2xl p-4 shadow-xl border border-gray-100 z-30 animate-float-slow w-48">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles size={12} className="text-zaika-accent" />
                <span className="text-[10px] font-bold text-zaika-accent uppercase tracking-wider">Zaika Suggests</span>
              </div>
              <h4 className="font-black text-zaika-navy text-sm leading-tight mb-2">Creamy Tomato<br/>Veg Pasta</h4>
              <p className="text-xs text-gray-500 mb-3 flex items-center gap-1 font-bold"><Calendar size={12} strokeWidth={3}/> 25 mins</p>
              <button className="w-full bg-[#fff8e6] text-[#c9951a] hover:bg-yellow-100 transition-colors text-xs font-bold py-2 rounded-xl">View Recipe</button>
            </div>

            {/* Floating Element 2 - Chat Bubble */}
            <div className="absolute bottom-16 right-10 bg-blue-500 rounded-[28px] rounded-br-sm p-4 shadow-2xl z-30 text-white animate-float-medium flex gap-3 items-center max-w-[250px] border-4 border-[#fafaf9]">
               <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-2 border-white/30 backdrop-blur-sm">
                  <ChefHat size={24} className="text-white drop-shadow-md" />
               </div>
               <div>
                  <p className="text-sm font-black leading-tight flex items-center gap-1">Hi! I'm Zaika <span className="text-lg">👋</span></p>
                  <p className="text-xs text-blue-100 mt-0.5 font-medium">What shall we cook today?</p>
               </div>
            </div>
            
            {/* Tiny microphone floatie */}
            <div className="absolute bottom-6 right-8 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg z-40 text-blue-500">
               <Sparkles size={18} strokeWidth={2.5} />
            </div>

          </motion.div>
        </div>
      </section>

      {/* Feature Row */}
      <section className="relative z-20 -mt-10 mb-24 max-w-[1400px] mx-auto px-6">
        <div className="bg-white rounded-full shadow-lg shadow-gray-200/50 border border-gray-100 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 overflow-x-auto hide-scrollbar px-10">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 min-w-[200px] shrink-0 group cursor-pointer">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${feature.color} transition-transform group-hover:scale-110`}>
                <feature.icon size={20} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-zaika-navy leading-tight mb-0.5 group-hover:text-zaika-primary transition-colors">{feature.title}</h4>
                <p className="text-[11px] text-gray-500 font-medium">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Flavors Section */}
      <section className="py-12 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-zaika-navy mb-3 flex items-center gap-3 relative">
                Explore <span className="text-blue-600">Global Flavors</span> 
                <YellowLoop />
              </h2>
              <p className="text-gray-500 font-bold text-sm">Discover recipes from around the world</p>
            </div>
            <Link href="/discover" className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 rounded-full font-bold text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              View all cuisines <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {cuisines.map((cuisine, idx) => (
              <div key={idx} className={`rounded-3xl p-6 flex flex-col items-center text-center shadow-sm border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-2 cursor-pointer ${cuisine.color}`}>
                <div className="w-24 h-24 rounded-full bg-white shadow-md flex items-center justify-center text-5xl mb-5 border border-gray-50 overflow-hidden shrink-0">
                  {cuisine.image.startsWith('/') ? <img src={cuisine.image} alt={cuisine.name} className="w-full h-full object-cover" /> : cuisine.image}
                </div>
                <h3 className="font-black text-zaika-navy text-lg mb-1">{cuisine.name}</h3>
                <p className="text-xs font-bold text-gray-500 mb-5">{cuisine.desc}</p>
                <div className="text-[10px] uppercase tracking-widest font-black text-gray-400 bg-white/60 px-4 py-1.5 rounded-full border border-black/5">
                  {cuisine.recipes}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center mb-6">
             <ZaikaAiLogo size="md" />
          </div>
          <p className="text-gray-400 text-sm font-black mb-2">
            Cook Smarter. Eat Happier.
          </p>
          <p className="text-gray-400 text-xs font-bold">
            &copy; {new Date().getFullYear()} Zaika-ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}