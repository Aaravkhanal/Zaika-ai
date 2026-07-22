'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Utensils, Target, Volume2, ShoppingCart, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AlchemyLoader from '@/components/ui/AlchemyLoader';
import { Leaf, Wheat, Drumstick } from 'lucide-react';
import TagInput from '@/components/ui/TagInput';
import ZaikaAiButton from '@/components/ui/ZaikaAiButton';

// ⭐ Toast Imports
import Toast from '@/components/ui/Toast';
import { useToast } from '@/app/hooks/useToast';


interface Recipe {
  _id?: string;
  title: string;
  time: string;
  image?: string;
  ingredients: Array<{ item: string; missing: boolean }>;
  instructions: string[];
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  tip: string;
}

export default function GeneratePage() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [staples, setStaples] = useState(true);
  const [dietary, setDietary] = useState<string[]>([]);
  const [healthyMode, setHealthyMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveToggle = async () => {
    if (!recipe) return;
    try {
      if (isSaved) {
        const res = await fetch(`/api/recipes?id=${recipe._id}`, { method: 'DELETE' });
        if (res.ok) {
          setIsSaved(false);
          showToast('Removed from Cookbook', 'info');
        } else {
          showToast('Failed to remove recipe', 'error');
        }
      } else {
        const res = await fetch('/api/recipes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: recipe.title,
            time: recipe.time,
            ingredients: recipe.ingredients,
            instructions: recipe.instructions,
            macros: recipe.macros,
            tip: recipe.tip,
            image: recipe.image
          })
        });
        const data = await res.json();
        if (res.ok) {
          setIsSaved(true);
          if (data.recipe) {
            setRecipe({ ...recipe, _id: data.recipe._id });
          }
          showToast('Saved to Cookbook!', 'success');
        } else {
          showToast('Failed to save recipe', 'error');
        }
      }
    } catch (error) {
      showToast('An error occurred', 'error');
    }
  };

  // ⭐ Toast Hook
  const { toasts, showToast, removeToast } = useToast();

  // Load voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const dietaryOptions = [
    { id: 'vegan', label: 'Vegan', icon: Leaf },
    { id: 'keto', label: 'Keto', icon: Drumstick },
    { id: 'gluten-free', label: 'Gluten-Free', icon: Wheat }
  ];

  // Helper: Validation API
  const validateContent = async (text: string): Promise<{ valid: boolean; reason?: string }> => {
    try {
      const res = await fetch('/api/validate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      return await res.json();
    } catch (e) {
      return { valid: true }; // Fail open
    }
  };

  const generateRecipe = async () => {
    setLoading(true);
    setRecipe(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ingredients,
          dietary,
          healthyMode,
          staples
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate recipe');
      }

      setRecipe(data.recipe);
      setIsSaved(true);
    } catch (error: any) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const speakInstructions = () => {
    if (!recipe || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    if (!isReading) {
      const text = recipe.instructions
        .map((step, i) => `Step ${i + 1}. ${step}`)
        .join('. ');

      const utterance = new SpeechSynthesisUtterance(text);

      const femaleVoice = voices.find(voice =>
        voice.name.includes('Google US English Female') ||
        voice.name.includes('Microsoft Zira') ||
        voice.name.includes('Samantha') ||
        voice.name.includes('Karen') ||
        voice.name.includes('Victoria') ||
        voice.name.includes('Moira') ||
        voice.name.includes('Fiona') ||
        voice.name.includes('Female') ||
        (voice.lang.startsWith('en') && voice.name.toLowerCase().includes('female'))
      );

      if (femaleVoice) utterance.voice = femaleVoice;

      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 1.0;

      utterance.onend = () => setIsReading(false);
      utterance.onerror = () => setIsReading(false);

      window.speechSynthesis.speak(utterance);
      setIsReading(true);
    } else {
      setIsReading(false);
    }
  };

  const addToShoppingList = async (item: string) => {
    try {
      await fetch('/api/shopping-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item })
      });

      showToast(`Added "${item}" to your shopping list!`, 'success');
    } catch (error) {
      showToast('Failed to add to shopping list', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 pt-4 pb-24">

      {/* ⭐ Toast Notifications */}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}

      {/* LEFT SIDE — INPUT SECTION */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-subtle border border-zaika-border">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-black text-zaika-navy mb-2 tracking-tight">
              Cook with Zaika
            </h1>
            <p className="text-gray-500 font-medium">Add ingredients and let AI do the magic.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block font-bold text-zaika-navy mb-3 text-sm">Your Ingredients</label>
              <TagInput
                tags={ingredients}
                setTags={setIngredients}
                placeholder="e.g. chicken, rice, tomatoes"
                onValidate={validateContent}
                onError={(msg) => showToast(msg, 'error')}
              />
            </div>

            {/* Staples Toggle */}
            <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-zaika-border">
              <input
                type="checkbox"
                id="staples"
                checked={staples}
                onChange={(e) => setStaples(e.target.checked)}
                className="w-5 h-5 accent-zaika-primary rounded cursor-pointer"
              />
              <label htmlFor="staples" className="font-semibold text-zaika-navy text-sm cursor-pointer flex-1">
                Assume I have kitchen staples
              </label>
              <div className="group relative">
                <Info size={16} className="text-gray-400" />
                <div className="absolute right-0 bottom-full mb-2 w-48 bg-zaika-navy text-white text-xs p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  Oil, salt, pepper, garlic, onion, butter
                </div>
              </div>
            </div>

            {/* Dietary Filters */}
            <div>
              <label className="block font-bold text-zaika-navy mb-3 text-sm">Dietary Needs</label>
              <div className="grid grid-cols-3 gap-3">
                {dietaryOptions.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setDietary(prev =>
                        prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
                      );
                    }}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                      dietary.includes(id)
                      ? 'bg-red-50 border-red-200 text-zaika-primary'
                      : 'bg-white border-zaika-border text-gray-500 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                  >
                    <Icon size={20} className={dietary.includes(id) ? 'text-zaika-primary' : 'text-gray-400'} />
                    <span className="text-xs font-bold">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Healthy Mode */}
            <div>
              <button
                onClick={() => setHealthyMode(!healthyMode)}
                className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                  healthyMode
                  ? 'bg-green-50 border-green-200 text-green-700'
                  : 'bg-white border-zaika-border text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${healthyMode ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Target size={18} className={healthyMode ? 'text-green-600' : 'text-gray-500'} />
                  </div>
                  <span className="font-bold text-sm">Healthy Mode</span>
                </div>
                <div className={`w-10 h-6 rounded-full p-1 transition-colors ${healthyMode ? 'bg-green-500' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${healthyMode ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>

            {/* Generate Button */}
            <div className="pt-4 border-t border-zaika-border">
              <ZaikaAiButton
                onClick={generateRecipe}
                icon={Sparkles}
                disabled={ingredients.length === 0 || loading}
                className="w-full h-14 text-lg rounded-2xl"
              >
                {loading ? 'Consulting the Chef...' : 'Generate Magic'}
              </ZaikaAiButton>
            </div>
          </div>
        </div>
      </motion.div>

      {/* RIGHT SIDE — Recipe Display */}
      <div>
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loader"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="h-full flex items-center justify-center bg-white rounded-3xl p-12 text-center shadow-sm border border-zaika-border min-h-[500px]"
            >
              <AlchemyLoader text="Inventing something delicious..." />
            </motion.div>
          )}

          {!loading && recipe && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-subtle border border-zaika-border overflow-hidden"
            >
              {/* Header */}
              <div className="bg-zaika-navy text-white p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-black mb-4 tracking-tight leading-tight">{recipe.title}</h2>
                <div className="flex gap-4">
                  <div className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm font-bold text-sm flex items-center gap-2">
                    <span className="text-zaika-accent">⏱️</span> {recipe.time}
                  </div>
                  <div className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm font-bold text-sm flex items-center gap-2">
                    <span className="text-zaika-primary">🔥</span> {recipe.macros.calories} cal
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Ingredients */}
                <div>
                  <h3 className="text-lg font-black text-zaika-navy mb-4 flex items-center gap-2">
                    <ShoppingCart size={20} className="text-zaika-primary" />
                    Ingredients
                  </h3>
                  <motion.ul
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
                    }}
                  >
                    {recipe.ingredients.map((ing, idx) => (
                      <motion.li
                        key={idx}
                        variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-zaika-border group"
                      >
                        <span className={`text-sm font-medium ${ing.missing ? 'text-red-500' : 'text-zaika-navy'}`}>
                          {ing.item}
                        </span>
                        {ing.missing && (
                          <button
                            onClick={() => addToShoppingList(ing.item)}
                            className="text-xs bg-white text-zaika-primary px-2 py-1 rounded-md border border-red-200 shadow-sm hover:bg-red-50 transition-colors font-bold opacity-0 group-hover:opacity-100"
                          >
                            + List
                          </button>
                        )}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>

                {/* Macros Mini-Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
                    <div className="font-black text-lg text-blue-700">{recipe.macros.protein}g</div>
                    <div className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">Protein</div>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-xl border border-yellow-100 text-center">
                    <div className="font-black text-lg text-yellow-700">{recipe.macros.carbs}g</div>
                    <div className="text-[10px] font-bold text-yellow-600 uppercase tracking-wider">Carbs</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-xl border border-green-100 text-center">
                    <div className="font-black text-lg text-green-700">{recipe.macros.fats}g</div>
                    <div className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Fats</div>
                  </div>
                </div>

                {/* Instructions */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-black text-zaika-navy flex items-center gap-2">
                      <Utensils size={20} className="text-zaika-primary" />
                      Instructions
                    </h3>
                    <button
                      onClick={speakInstructions}
                      className={`p-2 rounded-lg transition-colors ${isReading ? 'bg-red-100 text-zaika-primary' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                      <Volume2 size={18} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recipe.instructions.map((step, idx) => (
                      <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white border border-zaika-border shadow-sm">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-50 text-zaika-primary flex items-center justify-center font-black text-sm">
                          {idx + 1}
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed pt-1.5">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tip */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={48} className="text-yellow-600" />
                  </div>
                  <h3 className="text-sm font-black text-yellow-800 mb-1 flex items-center gap-2">
                    <Sparkles size={16} />
                    Zaika's Magic Tip
                  </h3>
                  <p className="text-sm text-yellow-900 font-medium relative z-10 leading-relaxed">{recipe.tip}</p>
                </div>
                
                {/* Actions */}
                 <div className="flex gap-3 pt-4">
                   <button 
                     onClick={handleSaveToggle}
                     className={`flex-1 font-bold py-4 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
                       isSaved 
                         ? 'bg-green-50 border-2 border-green-200 text-green-700 hover:bg-green-100' 
                         : 'bg-zaika-navy text-white hover:bg-gray-800'
                     }`}
                   >
                     {isSaved ? '✓ Saved to Cookbook' : 'Save to Cookbook'}
                   </button>
                   <button 
                     onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
                     className="flex-1 bg-zaika-surface text-zaika-navy border-2 border-zaika-border font-bold py-4 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center gap-2"
                   >
                     <Sparkles size={18} /> Ask AI
                   </button>
                 </div>
              </div>
            </motion.div>
          )}

          {!recipe && !loading && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center bg-white/50 border-2 border-dashed border-zaika-border rounded-3xl p-12 text-center min-h-[500px]"
            >
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-zaika-border flex items-center justify-center mb-6">
                <Utensils size={32} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-zaika-navy mb-2">Ready to Cook?</h3>
              <p className="text-gray-500 font-medium max-w-xs">Add your ingredients on the left and I'll invent something amazing.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
