'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Utensils, Sparkles, User, Loader2, ChefHat } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  recipe?: any;
}

export default function ZaikaSousChef() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'assistant',
      content: "Hello! I'm your Zaika Sous Chef. How can I help you in the kitchen today? 👨‍🍳"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
    };
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => {
      window.removeEventListener('open-ai-chat', handleOpenChat);
    };
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Create context payload (last 5 messages)
      const messageHistory = [...messages, userMessage].slice(-6).map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messageHistory })
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        let finalContent = data.reply;
        let parsedRecipe = null;
        
        // Extract <recipe_json> block
        const recipeMatch = finalContent.match(/<recipe_json>([\s\S]*?)<\/recipe_json>/);
        if (recipeMatch) {
          try {
            const rawJson = JSON.parse(recipeMatch[1].trim());
            // Format into StaticRecipe
            const id = rawJson.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const encodedTitle = encodeURIComponent(rawJson.title + ' delicious authentic ' + rawJson.category + ' food photography');
            const imgUrl = `https://image.pollinations.ai/prompt/${encodedTitle}?width=800&height=600&nologo=true`;
            
            parsedRecipe = {
              _id: id + '-' + Date.now(), // Ensure uniqueness
              title: rawJson.title,
              category: rawJson.category,
              time: rawJson.time,
              image: imgUrl,
              ingredients: rawJson.ingredients.map((i: string) => ({ item: i })),
              instructions: rawJson.instructions,
              macros: {
                calories: rawJson.cals,
                protein: Math.floor((rawJson.cals || 500) * 0.04) || 20,
                carbs: Math.floor((rawJson.cals || 500) * 0.09) || 50,
                fats: Math.floor((rawJson.cals || 500) * 0.03) || 15
              },
              tip: rawJson.tip,
              createdBy: { name: 'Zaika AI' },
              isSavedFromChat: true
            };

            // Save to localStorage
            const saved = JSON.parse(localStorage.getItem('saved_ai_recipes') || '[]');
            saved.unshift(parsedRecipe); // Add to front
            localStorage.setItem('saved_ai_recipes', JSON.stringify(saved));
            
            // Dispatch event to notify Discover page to reload
            window.dispatchEvent(new CustomEvent('ai-recipe-saved'));

          } catch (e) {
            console.error("Failed to parse recipe JSON", e);
          }
          // Remove the JSON block from the chat output
          finalContent = finalContent.replace(/<recipe_json>[\s\S]*?<\/recipe_json>/, '').trim();
        }

        setMessages(prev => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: finalContent,
            recipe: parsedRecipe
          }
        ]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "Sorry, I'm having trouble connecting to the kitchen right now. Please try again later."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Zaika Sous Chef"
            className="fixed bottom-6 right-6 z-50 w-15 h-15 md:w-16 md:h-16 bg-zaika-primary text-white rounded-full shadow-xl shadow-zaika-primary/40 border border-white/20 flex items-center justify-center group overflow-hidden"
            style={{ width: 60, height: 60 }}
          >
            <Utensils size={26} className="relative z-10 transition-transform duration-200 group-hover:rotate-12" />
            {/* Radial highlight overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-6rem)] bg-white rounded-3xl shadow-2xl border border-zaika-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white text-zaika-navy p-4 flex items-center justify-between shadow-sm relative overflow-hidden border-b border-gray-100 rounded-t-3xl">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-red-50 opacity-80 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center border border-red-100">
                  <ChefHat size={20} className="text-zaika-primary" />
                </div>
                <div>
                  <h3 className="font-black text-lg leading-none mb-1">Zaika Sous Chef</h3>
                  <p className="text-xs text-gray-500 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 text-gray-500 transition-colors relative z-10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-zaika-bg space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    {/* Avatar */}
                    <div className="flex-shrink-0 mt-auto">
                      {msg.role === 'user' ? (
                        <div className="w-6 h-6 rounded-full bg-zaika-navy text-white flex items-center justify-center">
                          <User size={12} />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-red-50 text-zaika-primary flex items-center justify-center border border-red-100">
                          <ChefHat size={12} strokeWidth={2.5} />
                        </div>
                      )}
                    </div>

                    {/* Bubble */}
                    <div className="flex flex-col gap-2">
                      {msg.content && (
                        <div 
                          className={`p-3 rounded-2xl ${
                            msg.role === 'user' 
                              ? 'bg-zaika-navy text-white rounded-br-sm' 
                              : 'bg-white border border-zaika-border text-zaika-navy rounded-bl-sm shadow-sm'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      )}
                      
                      {/* Recipe Card Injection */}
                      {msg.recipe && (
                        <div className="bg-white border border-zaika-primary/30 rounded-2xl overflow-hidden shadow-sm flex flex-col w-64 mt-1">
                          <div className="h-24 w-full relative bg-gray-100">
                            <img src={msg.recipe.image} alt={msg.recipe.title} className="w-full h-full object-cover" />
                            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-zaika-navy text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {msg.recipe.category}
                            </div>
                          </div>
                          <div className="p-3">
                            <h4 className="font-bold text-sm leading-tight text-zaika-navy mb-1">{msg.recipe.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                              <span>⏱️ {msg.recipe.time}</span>
                              <span>🔥 {msg.recipe.macros.calories} cal</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-green-600 font-bold bg-green-50 px-2 py-1 rounded-full w-fit border border-green-100">
                              <Sparkles size={10} /> Saved to Discover
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%]">
                    <div className="flex-shrink-0 mt-auto">
                      <div className="w-6 h-6 rounded-full bg-red-50 text-zaika-primary flex items-center justify-center border border-red-100">
                        <ChefHat size={12} strokeWidth={2.5} />
                      </div>
                    </div>
                    <div className="p-4 bg-white border border-zaika-border rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-2">
                      <Loader2 size={16} className="text-zaika-primary animate-spin" />
                      <span className="text-xs text-gray-500 font-bold">Chef is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-zaika-border">
              <div className="flex items-end gap-2 bg-gray-50 border border-zaika-border rounded-2xl p-1 focus-within:ring-2 focus-within:ring-zaika-primary/50 transition-all">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask about ingredients, techniques..."
                  className="flex-1 max-h-32 min-h-[44px] bg-transparent resize-none outline-none py-3 px-3 text-sm text-zaika-navy placeholder:text-gray-400"
                  rows={1}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 rounded-xl bg-zaika-primary text-white flex items-center justify-center flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed mb-1 mr-1 hover:bg-red-600 transition-colors shadow-sm"
                >
                  <Send size={18} className="ml-0.5" />
                </button>
              </div>
              <div className="text-[10px] text-center text-gray-400 mt-2 font-medium">
                Zaika Sous Chef can make mistakes. Consider verifying.
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
