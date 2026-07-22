import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

// Server-side in-memory cache for validated inputs
const validationCache = new Map<string, { valid: boolean; reason?: string }>();

// Safe vocabulary for immediate validation bypass (no LLM latency)
const SAFE_WORDS = new Set([
  // Proteins
  'chicken', 'beef', 'pork', 'fish', 'mutton', 'lamb', 'shrimp', 'prawn', 'salmon', 'tuna',
  'egg', 'eggs', 'tofu', 'paneer', 'turkey', 'bacon', 'sausage', 'ham',
  // Vegetables
  'onion', 'onions', 'potatoes', 'potato', 'tomato', 'tomatoes', 'garlic', 'ginger', 'carrot', 'carrots',
  'spinach', 'cabbage', 'broccoli', 'cauliflower', 'mushroom', 'mushrooms', 'bell pepper',
  'bell peppers', 'capsicum', 'chili', 'chilli', 'chilies', 'lettuce', 'cucumber', 'cucumbers',
  'peas', 'corn', 'pumpkin', 'eggplant', 'zucchini', 'celery', 'cilantro', 'coriander', 'mint',
  'basil', 'parsley', 'rosemary', 'thyme', 'oregano', 'lemon', 'lime', 'lemon juice', 'lime juice',
  // Staples & Pantry
  'salt', 'pepper', 'sugar', 'oil', 'butter', 'ghee', 'olive oil', 'vegetable oil', 'coconut oil',
  'flour', 'rice', 'pasta', 'noodle', 'noodles', 'milk', 'cheese', 'yogurt', 'curd', 'cream',
  'water', 'bread', 'yeast', 'vinegar', 'soy sauce', 'honey', 'maple syrup', 'mustard', 'mayo',
  'mayonnaise', 'ketchup',
  // Grains & Legumes
  'lentil', 'lentils', 'dal', 'bean', 'beans', 'chickpea', 'chickpeas', 'quinoa', 'oats', 'oatmeal',
  // Fruits
  'apple', 'apples', 'banana', 'bananas', 'orange', 'oranges', 'grapes', 'strawberry', 'strawberries',
  'blueberry', 'blueberries', 'raspberry', 'mango', 'mangoes', 'pineapple', 'peach', 'pear', 'plum',
  'coconut', 'avocado', 'avocados',
  // Spices & Herbs
  'cumin', 'turmeric', 'cardamom', 'cinnamon', 'clove', 'cloves', 'nutmeg', 'paprika', 'cayenne',
  'chili powder', 'garam masala', 'black pepper', 'white pepper',
  // Nepali / South Asian staples
  'aloo', 'pyaz', 'lasun', 'dhaniya', 'jeera', 'besan', 'maida', 'suji', 'dahi'
]);

// Helper to clean quantity and check if remainder is a safe word
function isSafeIngredient(text: string): boolean {
  const clean = text
    .toLowerCase()
    .replace(/^\d+(?:\.\d+)?(?:\/\d+)?\s*(?:g|gm|gms|kg|ml|l|ltr|cup|cups|tbsp|tsp|piece|pieces|pcs|oz|lb|slice|slices)?\s+/i, '')
    .trim();
  return SAFE_WORDS.has(clean);
}

export async function POST(req: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { text } = await req.json();

        if (!text || typeof text !== 'string') {
            return NextResponse.json({ valid: true }); // Empty input is handled by UI
        }

        const trimmedText = text.trim();

        // 1. Fast-path check: standard ingredients
        if (isSafeIngredient(trimmedText)) {
            console.log(`⚡ Fast-path validation success for: "${trimmedText}"`);
            return NextResponse.json({ valid: true });
        }

        // 2. Check local in-memory cache
        if (validationCache.has(trimmedText)) {
            console.log(`💾 Cache hit validation success for: "${trimmedText}"`);
            return NextResponse.json(validationCache.get(trimmedText));
        }

        // 3. Fallback to LLM validation
        console.log(`🤖 LLM validation fallback for: "${trimmedText}"`);
        const completion = await openai.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: `You are a content moderator for a cooking app. 
          Analyze the user input. It should be a food ingredient, a dish name, or a cooking-related question.
          
          If the input is:
          1. Offensive, hate speech, or inappropriate -> INVALID
          2. Complete gibberish (random characters) -> INVALID
          3. Clearly not related to food/cooking contexts -> INVALID
          4. Valid food/cooking text -> VALID

          Respond with ONLY JSON: { "valid": boolean, "reason": "short explanation for user" }`
                },
                { role: 'user', content: trimmedText }
            ],
            model: 'meta/llama-3.1-70b-instruct',
            temperature: 0,
            max_tokens: 100,
        });

        const responseText = completion.choices[0]?.message?.content || '{}';
        const jsonStr = responseText.replace(/```json\n?|```/g, '').trim();

        let result;
        try {
            result = JSON.parse(jsonStr);
        } catch (e) {
            console.error('Moderation parse error', e);
            // Fail open if AI fails
            return NextResponse.json({ valid: true });
        }

        // Store result in cache (limit size to prevent memory leaks)
        if (validationCache.size > 1000) {
            const firstKey = validationCache.keys().next().value;
            if (firstKey !== undefined) {
                validationCache.delete(firstKey);
            }
        }
        validationCache.set(trimmedText, result);

        return NextResponse.json(result);

    } catch (error: any) {
        console.error('Validation error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
