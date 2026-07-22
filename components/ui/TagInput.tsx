'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface TagInputProps {
  tags: string[];
  setTags: (tags: string[]) => void;
  placeholder: string;
  onValidate?: (text: string) => Promise<{ valid: boolean, reason?: string }>;
  onError?: (msg: string) => void;
}

export default function TagInput({ tags, setTags, placeholder, onValidate, onError }: TagInputProps) {
  const [input, setInput] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  const addTag = async () => {
    const trimmed = input.trim();
    if (trimmed && !tags.includes(trimmed)) {
      if (onValidate) {
        setIsValidating(true);
        const { valid, reason } = await onValidate(trimmed);
        setIsValidating(false);

        if (!valid) {
          onError?.(reason || 'Invalid input');
          return;
        }
      }

      setTags([...tags, trimmed]);
      setInput('');
    }
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTag()}
          placeholder={placeholder}
          className="flex-1 min-w-0 px-4 py-3 bg-white border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary focus:border-transparent text-zaika-navy text-sm sm:text-base shadow-sm transition-all w-full"
        />
        <button
          onClick={addTag}
          disabled={isValidating}
          className="px-6 py-3 bg-zaika-primary text-white font-bold rounded-xl shadow-sm hover:shadow-md hover:bg-red-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 w-full sm:w-auto"
        >
          <Plus size={18} />
          {isValidating ? '...' : 'Add'}
        </button>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {tags.map((tag, idx) => (
            <div key={idx} className="bg-red-50 text-zaika-primary px-3 py-1.5 rounded-lg font-bold flex items-center gap-2 text-sm animate-in fade-in zoom-in duration-200 shadow-sm border border-red-100">
              <span className="break-all">{tag}</span>
              <button
                className="hover:text-red-800 transition-colors bg-white rounded-full p-0.5"
                onClick={() => setTags(tags.filter((_, i) => i !== idx))}
              >
                <X size={14} strokeWidth={3} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}