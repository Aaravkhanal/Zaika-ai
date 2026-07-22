'use client';

import { useState, useMemo, useEffect } from 'react';
import { Utensils, Globe, Sparkles, Compass, Clock, Flame, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { readyRecipes, StaticRecipe } from '@/lib/ready-recipes';
import RecipeModal from '@/components/ui/RecipeModal';
import MoodFoodRecommender from '@/components/MoodFoodRecommender';
import Image from 'next/image';

// Cuisine identity map — emoji flag + description
const cuisineIdentity: Record<string, { flag: string; description: string }> = {
  Italian:    { flag: '🇮🇹', description: 'Pasta, pizza & rustic flavors' },
  Mexican:    { flag: '🇲🇽', description: 'Spicy, vibrant street food' },
  Japanese:   { flag: '🇯🇵', description: 'Delicate, umami-rich dishes' },
  Indian:     { flag: '🇮🇳', description: 'Bold spices, rich curries' },
  Thai:       { flag: '🇹🇭', description: 'Sweet, sour & aromatic' },
  French:     { flag: '🇫🇷', description: 'Classic bistro cuisine' },
  Chinese:    { flag: '🇨🇳', description: 'Wok-fired & deeply savory' },
  Greek:      { flag: '🇬🇷', description: 'Mediterranean simplicity' },
  Spanish:    { flag: '🇪🇸', description: 'Tapas, paella & saffron' },
  Lebanese:   { flag: '🇱🇧', description: 'Fresh herbs, mezze & more' },
  Korean:     { flag: '🇰🇷', description: 'Fermented, bold & comforting' },
  Vietnamese: { flag: '🇻🇳', description: 'Fresh, bright & herbaceous' },
  Turkish:    { flag: '🇹🇷', description: 'Kebabs, spice & heritage' },
  Moroccan:   { flag: '🇲🇦', description: 'Tagines & aromatic spices' },
  Brazilian:  { flag: '🇧🇷', description: 'Tropical flavors & churrasco' },
  Ethiopian:  { flag: '🇪🇹', description: 'Injera, stews & communal feasts' },
  Peruvian:   { flag: '🇵🇪', description: 'Ceviche, fusion & Andean staples' },
  Jamaican:   { flag: '🇯🇲', description: 'Jerk, reggae vibes & island spice' },
  American:   { flag: '🇺🇸', description: 'BBQ, burgers & comfort classics' },
  Nepali:     { flag: '🇳🇵', description: 'Dal bhat, momos & mountain warmth' },
};

// Skeleton card for loading states
function RecipeCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-zaika-border animate-pulse">
      <div className="h-36 bg-gray-100" />
      <div className="p-3 space-y-2">
        <div className="h-3.5 bg-gray-100 rounded w-3/4" />
        <div className="h-3 bg-gray-100 rounded w-1/2" />
        <div className="flex gap-2 pt-1">
          <div className="h-5 bg-gray-100 rounded-md w-16" />
          <div className="h-5 bg-gray-100 rounded-md w-14" />
        </div>
      </div>
    </div>
  );
}

// Individual recipe card
function RecipeCard({ recipe, onClick }: { recipe: StaticRecipe; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-subtle hover:shadow-subtle-hover border border-zaika-border cursor-pointer flex flex-col group"
    >
      {/* Image */}
      <div className="relative h-36 w-full overflow-hidden bg-gray-100 flex-shrink-0">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Category badge */}
        <div className="absolute top-2.5 left-2.5">
          <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md text-zaika-navy text-[11px] font-bold rounded-lg shadow-sm">
            {recipe.category}
          </span>
        </div>
        {/* Time chip — top right */}
        <div className="absolute top-2.5 right-2.5">
          <span className="px-2 py-1 bg-zaika-primary/90 backdrop-blur-md text-white text-[11px] font-bold rounded-lg shadow-sm flex items-center gap-1">
            <Clock size={10} /> {recipe.time}
          </span>
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-3 flex-1 flex flex-col">
        <h3 className="text-sm font-bold text-zaika-navy line-clamp-2 leading-snug mb-2 group-hover:text-zaika-primary transition-colors duration-200">
          {recipe.title}
        </h3>
        <div className="flex items-center gap-1.5 mt-auto text-[11px] font-semibold text-gray-500">
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
            <Sparkles size={10} className="text-zaika-accent" />
            {recipe.macros.calories} cal
          </span>
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
            <Utensils size={10} className="text-gray-400" />
            {recipe.ingredients.length} items
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Rich section header
function CuisineSectionHeader({ category, count }: { category: string; count: number }) {
  const identity = cuisineIdentity[category];
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="flex items-center gap-2.5">
        {identity && (
          <span className="text-2xl leading-none" role="img" aria-label={category}>
            {identity.flag}
          </span>
        )}
        <div>
          <h2 className="text-xl font-black text-zaika-navy leading-none">{category}</h2>
          {identity && (
            <p className="text-xs text-gray-400 font-medium mt-0.5">{identity.description}</p>
          )}
        </div>
      </div>
      <span className="text-xs font-bold text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">
        {count} {count === 1 ? 'recipe' : 'recipes'}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-zaika-border to-transparent" />
    </div>
  );
}

export default function DiscoverPage() {
  const [allRecipes, setAllRecipes] = useState<StaticRecipe[]>(readyRecipes);
  const [selectedRecipe, setSelectedRecipe] = useState<StaticRecipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    // Small delay to allow skeleton to show before images stream in
    const t = setTimeout(() => setImagesLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const loadSavedRecipes = () => {
      try {
        const saved = JSON.parse(localStorage.getItem('saved_ai_recipes') || '[]');
        if (saved.length > 0) {
          setAllRecipes([...saved, ...readyRecipes]);
        }
      } catch (e) {
        console.error('Failed to load saved AI recipes', e);
      }
    };
    
    loadSavedRecipes();
    window.addEventListener('ai-recipe-saved', loadSavedRecipes);
    return () => window.removeEventListener('ai-recipe-saved', loadSavedRecipes);
  }, []);

  const uniqueCategories = Array.from(new Set(allRecipes.map(r => r.category)));
  const categories = ['All', ...uniqueCategories];

  const handleOpenModal = (recipe: StaticRecipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  // Group recipes by category
  const groupedRecipes = useMemo(() => {
    const groups: Record<string, StaticRecipe[]> = {};
    categories.slice(1).forEach(cat => {
      groups[cat] = allRecipes.filter(r => r.category === cat);
    });
    return groups;
  }, [categories, allRecipes]);

  const filteredRecipes = activeCategory === 'All'
    ? allRecipes
    : allRecipes.filter(r => r.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto pb-24 space-y-12">
      
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <Compass className="text-zaika-primary" size={30} />
          <h1 className="text-3xl md:text-5xl font-black text-zaika-navy tracking-tight">Discover</h1>
        </div>
        <p className="text-lg text-gray-500 font-medium">
          Find exactly what you need based on how you feel.
        </p>
      </motion.div>

      {/* 1. Mood Recommender */}
      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <MoodFoodRecommender />
      </motion.section>

      {/* 2. Global Cuisine */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="pt-4"
      >
        {/* Section title */}
        <div className="flex items-center gap-3 mb-6">
          <Globe className="text-zaika-accent" size={24} />
          <h2 className="text-2xl md:text-3xl font-black text-zaika-navy">Global Cuisine</h2>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex gap-2 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl font-bold transition-all duration-200 flex-shrink-0 text-sm border snap-start cursor-pointer ${
                activeCategory === cat 
                  ? 'bg-zaika-primary text-white border-transparent shadow-md shadow-zaika-primary/20 scale-105' 
                  : 'bg-white text-gray-500 border-zaika-border hover:border-zaika-primary/50 hover:text-zaika-primary hover:bg-red-50'
              }`}
            >
              {cuisineIdentity[cat]?.flag && cat !== 'All' ? (
                <span>{cuisineIdentity[cat].flag} {cat}</span>
              ) : cat}
            </button>
          ))}
        </div>

        {/* Recipe Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {activeCategory === 'All' ? (
              // All categories — grouped sections
              <motion.div
                key="all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12"
              >
                {categories.slice(1).map(category => (
                  groupedRecipes[category]?.length > 0 && (
                    <motion.div 
                      key={category}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <CuisineSectionHeader
                        category={category}
                        count={groupedRecipes[category].length}
                      />
                      
                      {/* 4-col grid: 2 mobile → 3 tablet → 4 desktop */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {imagesLoaded
                          ? groupedRecipes[category].map(recipe => (
                              <RecipeCard
                                key={recipe._id}
                                recipe={recipe}
                                onClick={() => handleOpenModal(recipe)}
                              />
                            ))
                          : Array.from({ length: groupedRecipes[category].length }, (_, i) => (
                              <RecipeCardSkeleton key={i} />
                            ))
                        }
                      </div>
                    </motion.div>
                  )
                ))}
              </motion.div>
            ) : (
              // Single-category filtered grid
              <motion.div
                key={`filtered-${activeCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <CuisineSectionHeader
                  category={activeCategory}
                  count={filteredRecipes.length}
                />
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {imagesLoaded
                    ? filteredRecipes.map(recipe => (
                        <RecipeCard
                          key={recipe._id}
                          recipe={recipe}
                          onClick={() => handleOpenModal(recipe)}
                        />
                      ))
                    : Array.from({ length: 4 }, (_, i) => <RecipeCardSkeleton key={i} />)
                  }
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Recipe Modal */}
      <RecipeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recipe={selectedRecipe as any}
      />
    </div>
  );
}