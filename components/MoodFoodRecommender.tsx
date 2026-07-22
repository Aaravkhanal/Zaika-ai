'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import ZaikaAiButton from '@/components/ui/ZaikaAiButton';

const MOODS = [
  { id: 'happy', label: 'Happy & Energetic', emoji: '🌟' },
  { id: 'cozy', label: 'Cozy & Lazy', emoji: '🛋️' },
  { id: 'stressed', label: 'Stressed (Need Comfort)', emoji: '🥺' },
  { id: 'healthy', label: 'Light & Healthy', emoji: '🥗' },
  { id: 'spicy', label: 'Spicy & Adventurous', emoji: '🌶️' }
];

export default function MoodFoodRecommender() {
  const [selectedMood, setSelectedMood] = useState('');
  const [customMood, setCustomMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);

  const handleRecommend = async () => {
    const moodToUse = customMood.trim() || selectedMood;
    if (!moodToUse) return;

    setLoading(true);
    setRecommendations([]);

    try {
      const prompt = `I am feeling ${moodToUse}. Suggest 3 completely unique and creative dishes that perfectly match this mood. Return a JSON array of objects with 'title', 'time', 'description', and 'calories'.`;
      
      const res = await fetch('/api/mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      
      const data = await res.json();
      if (data.recipes) {
        setRecommendations(data.recipes);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sleek p-6 md:p-8 border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-black text-zaika-ai-black mb-2 flex items-center justify-center gap-2">
          <Sparkles className="text-zaika-ai-yellow" />
          Mood-Based Magic
        </h2>
        <p className="text-gray-500 font-medium">How are you feeling right now? Let Zaika AI suggest the perfect dish.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {MOODS.map(mood => (
          <button
            key={mood.id}
            onClick={() => { setSelectedMood(mood.label); setCustomMood(''); }}
            className={`px-4 py-2 rounded-full font-bold transition-all ${
              selectedMood === mood.label && !customMood
                ? 'bg-zaika-ai-red text-white shadow-md scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {mood.emoji} {mood.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Or type your exact mood (e.g., 'craving chocolate and sad')..."
          value={customMood}
          onChange={(e) => { setCustomMood(e.target.value); setSelectedMood(''); }}
          className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-zaika-ai-red focus:outline-none transition-colors"
        />
        <ZaikaAiButton 
          onClick={handleRecommend} 
          disabled={loading || (!selectedMood && !customMood)}
          variant="danger"
          className="whitespace-nowrap"
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Find Food'}
        </ZaikaAiButton>
      </div>

      <AnimatePresence>
        {recommendations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {recommendations.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-xl p-5 border border-gray-100 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-zaika-ai-yellow text-zaika-ai-black text-xs font-black px-3 py-1 rounded-bl-lg">
                  {rec.calories} cal
                </div>
                <h3 className="text-lg font-black text-zaika-ai-black mt-2 mb-2 pr-8 leading-tight">{rec.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{rec.description}</p>
                <div className="flex items-center justify-between text-sm font-bold text-gray-400">
                  <span>⏱️ {rec.time}</span>
                  <button className="text-zaika-ai-red hover:text-red-700 flex items-center gap-1">
                    Cook <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
