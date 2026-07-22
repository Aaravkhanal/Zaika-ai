'use client';

import { useState, useMemo, useEffect } from 'react';
import { Utensils, Globe, Sparkles, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { readyRecipes, StaticRecipe } from '@/lib/ready-recipes';
import RecipeModal from '@/components/ui/RecipeModal';
import MoodFoodRecommender from '@/components/MoodFoodRecommender';
import Image from 'next/image';

export default function DiscoverPage() {
  const [allRecipes, setAllRecipes] = useState<StaticRecipe[]>(readyRecipes);
  const [selectedRecipe, setSelectedRecipe] = useState<StaticRecipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    const loadSavedRecipes = () => {
      try {
        const saved = JSON.parse(localStorage.getItem('saved_ai_recipes') || '[]');
        if (saved.length > 0) {
          setAllRecipes([...saved, ...readyRecipes]);
        }
      } catch (e) {
        console.error("Failed to load saved AI recipes", e);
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

  // Group recipes by category for the "All" view
  const groupedRecipes = useMemo(() => {
    const groups: { [key: string]: StaticRecipe[] } = {};
    categories.slice(1).forEach(cat => {
      groups[cat] = allRecipes.filter(r => r.category === cat);
    });
    return groups;
  }, [categories, allRecipes]);

  // Animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const renderRecipeCard = (recipe: StaticRecipe) => (
    <motion.div
      key={recipe._id}
      layout
      variants={itemVars}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      onClick={() => handleOpenModal(recipe)}
      className="bg-white rounded-2xl overflow-hidden shadow-subtle border border-zaika-border cursor-pointer hover:shadow-subtle-hover transition-all group flex flex-col"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <Image 
          src={recipe.image} 
          alt={recipe.title} 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/95 backdrop-blur-md text-zaika-navy text-xs font-bold rounded-lg shadow-sm">
            {recipe.category}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-zaika-navy line-clamp-2 leading-tight flex-1 mr-2">{recipe.title}</h3>
          <span className="text-xs font-bold text-zaika-primary bg-red-50 px-2 py-1 rounded-md shrink-0 mt-1">
            {recipe.time}
          </span>
        </div>
        
        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-50 text-xs font-bold text-gray-500">
          <span className="flex items-center gap-1.5">
            <Sparkles size={14} className="text-zaika-accent" /> 
            {recipe.macros.calories} cal
          </span>
          <span className="flex items-center gap-1.5">
            <Utensils size={14} className="text-gray-400" /> 
            {recipe.ingredients.length} items
          </span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-6xl mx-auto pb-24 space-y-12">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <Compass className="text-zaika-primary" size={32} />
          <h1 className="text-3xl md:text-5xl font-black text-zaika-navy tracking-tight">Discover</h1>
        </div>
        <p className="text-xl text-gray-500 font-medium">Find exactly what you need based on how you feel.</p>
      </motion.div>

      {/* 1. Mood Recommender Module */}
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
        transition={{ delay: 0.2 }}
        className="pt-8"
      >
        <div className="flex items-center gap-3 mb-8">
          <Globe className="text-zaika-accent" size={28} />
          <h2 className="text-2xl md:text-3xl font-black text-zaika-navy">Global Cuisine</h2>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm flex-shrink-0 text-sm border ${
                activeCategory === cat 
                  ? 'bg-zaika-primary text-white border-transparent shadow-md' 
                  : 'bg-white text-gray-500 border-zaika-border hover:border-zaika-primary hover:text-zaika-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Recipe Rendering */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {activeCategory === 'All' ? (
              // Render Distinct Sections
              categories.slice(1).map(category => (
                groupedRecipes[category].length > 0 && (
                  <motion.div 
                    key={category} 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="mb-12"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <h2 className="text-xl font-bold text-zaika-navy">{category}</h2>
                      <div className="h-px flex-1 bg-zaika-border"></div>
                    </div>
                    
                    <motion.div 
                      variants={containerVars}
                      initial="hidden"
                      animate="show"
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                      {groupedRecipes[category].map(recipe => renderRecipeCard(recipe))}
                    </motion.div>
                  </motion.div>
                )
              ))
            ) : (
              // Render Filtered Grid
              <motion.div 
                key="filtered-grid"
                variants={containerVars}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {allRecipes.filter(r => r.category === activeCategory).map(recipe => renderRecipeCard(recipe))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Modal */}
      <RecipeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recipe={selectedRecipe as any}
      />
    </div>
  );
}