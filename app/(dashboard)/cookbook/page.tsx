'use client';

import { useEffect, useState } from 'react';
import { Utensils, Trash2, Globe, Eye, BookOpen, Clock, Flame } from 'lucide-react';
import Toast from '@/components/ui/Toast';
import { useToast } from '@/app/hooks/useToast';
import RecipeModal from '@/components/ui/RecipeModal';
import { motion, AnimatePresence } from 'framer-motion';

interface Recipe {
  _id: string;
  title: string;
  time: string;
  ingredients: Array<{ item: string; missing?: boolean }>;
  instructions: string[];
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  tip: string;
  isPublic: boolean;
  likes: number;
  createdAt: string;
}

export default function CookbookPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const res = await fetch('/api/recipes?type=my');
      const data = await res.json();
      setRecipes(data.recipes || []);
    } catch (error) {
      showToast('Failed to fetch recipes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteRecipe = async (id: string, title: string) => {
    try {
      const res = await fetch(`/api/recipes?id=${id}`, { method: 'DELETE' });

      if (!res.ok) {
        throw new Error('Failed to delete');
      }

      setRecipes(recipes.filter(r => r._id !== id));

      if (selectedRecipe?._id === id) {
        setSelectedRecipe(null);
      }

      showToast(`"${title}" deleted successfully`, 'success');
    } catch (error) {
      showToast('Failed to delete recipe', 'error');
    }
  };

  const togglePublic = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/recipes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipeId: id,
          updates: { isPublic: !currentStatus }
        })
      });

      const data = await res.json();

      setRecipes(recipes.map(r =>
        r._id === id ? { ...r, isPublic: data.recipe.isPublic } : r
      ));

      if (selectedRecipe?._id === id) {
        setSelectedRecipe({ ...selectedRecipe, isPublic: data.recipe.isPublic });
      }

      showToast(
        data.recipe.isPublic ? 'Recipe is now public!' : 'Recipe is now private',
        'info'
      );
    } catch (error) {
      showToast('Failed to update recipe', 'error');
    }
  };

  const handleDeleteFromModal = (recipeId: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteRecipe(recipeId, title);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center pt-24" suppressHydrationWarning>
        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm border border-zaika-border flex items-center justify-center mb-6 animate-pulse">
          <BookOpen size={32} className="text-gray-300" />
        </div>
        <p className="text-xl font-bold text-zaika-navy">Opening your cookbook...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-24 space-y-12">
      {/* Toast Notifications */}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}

      {/* Recipe Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        isOpen={selectedRecipe !== null}
        onClose={() => setSelectedRecipe(null)}
        onTogglePublic={selectedRecipe ? () => togglePublic(selectedRecipe._id, selectedRecipe.isPublic) : undefined}
        onDelete={selectedRecipe ? () => handleDeleteFromModal(selectedRecipe._id, selectedRecipe.title) : undefined}
        showActions={true}
        showToast={showToast}
        isOwner={true}
        isPublic={selectedRecipe?.isPublic}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="text-zaika-primary" size={32} />
          <h1 className="text-3xl md:text-5xl font-black text-zaika-navy tracking-tight">My Kitchen</h1>
        </div>
        <p className="text-xl text-gray-500 font-medium">
          All your magical creations in one place • {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}
        </p>
      </motion.div>

      {recipes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center bg-white/50 border-2 border-dashed border-zaika-border rounded-3xl p-16 text-center min-h-[400px]"
        >
          <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-zaika-border flex items-center justify-center mb-6">
            <Utensils size={32} className="text-gray-300" />
          </div>
          <h2 className="text-2xl font-black text-zaika-navy mb-2">Your cookbook is empty</h2>
          <p className="text-gray-500 max-w-sm mb-8">Generate your first magical recipe using Zaika AI to fill up this space.</p>
          <a href="/generate" className="px-6 py-3 bg-zaika-primary text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-sm">
            Start Cooking
          </a>
        </motion.div>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {recipes.map((recipe) => (
              <motion.div
                key={recipe._id}
                variants={item}
                layout
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white border border-zaika-border rounded-2xl shadow-subtle hover:shadow-subtle-hover transition-all flex flex-col overflow-hidden group cursor-pointer"
                onClick={() => setSelectedRecipe(recipe)}
              >
                {/* Card Header (replaces image if none exists) */}
                <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 border-b border-zaika-border min-h-[140px] flex flex-col justify-between">
                  <h3 className="text-xl font-bold text-zaika-navy mb-3 line-clamp-2 leading-tight group-hover:text-zaika-primary transition-colors">
                    {recipe.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-zaika-primary" /> {recipe.time}</span>
                    <span className="flex items-center gap-1.5"><Flame size={14} className="text-orange-500" /> {recipe.macros.calories} cal</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-md uppercase tracking-wide ${
                        recipe.isPublic ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {recipe.isPublic ? <Globe size={12}/> : <span className="opacity-70">🔒</span>}
                      {recipe.isPublic ? 'Public' : 'Private'}
                    </span>
                    {recipe.isPublic && (
                      <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                        ❤️ {recipe.likes}
                      </span>
                    )}
                  </div>

                  {/* Quick Preview */}
                  <div className="mb-6 flex-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Ingredients</p>
                    <ul className="text-sm text-gray-600 space-y-1.5 font-medium">
                      {recipe.ingredients.slice(0, 3).map((ing, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-zaika-primary opacity-50 mt-1">•</span>
                          <span className="line-clamp-1">{ing.item}</span>
                        </li>
                      ))}
                      {recipe.ingredients.length > 3 && (
                        <li className="text-gray-400 italic text-xs pt-1">
                          + {recipe.ingredients.length - 3} more...
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Macros Mini-Grid */}
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="font-black text-sm text-zaika-navy">{recipe.macros.protein}g</div>
                      <div className="text-[9px] font-bold text-gray-400 uppercase">Protein</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="font-black text-sm text-zaika-navy">{recipe.macros.carbs}g</div>
                      <div className="text-[9px] font-bold text-gray-400 uppercase">Carbs</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <div className="font-black text-sm text-zaika-navy">{recipe.macros.fats}g</div>
                      <div className="text-[9px] font-bold text-gray-400 uppercase">Fats</div>
                    </div>
                  </div>

                  {/* Actions (Stop propagation so we don't open modal twice) */}
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => togglePublic(recipe._id, recipe.isPublic)}
                      className={`flex-1 px-3 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                        recipe.isPublic
                          ? 'bg-green-50 text-green-700 hover:bg-green-100'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      title={recipe.isPublic ? 'Make Private' : 'Make Public'}
                    >
                      <Globe size={14} />
                      {recipe.isPublic ? 'Public' : 'Private'}
                    </button>

                    <button
                      onClick={() => deleteRecipe(recipe._id, recipe.title)}
                      className="px-3.5 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                      title="Delete Recipe"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}