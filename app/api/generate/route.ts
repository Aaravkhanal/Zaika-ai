import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import OpenAI from 'openai';
import { prisma } from '@/lib/prisma';
import { getRecipeCache, setRecipeCache } from '@/lib/services/cache';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    
    if (!session?.user) {
      console.error('❌ Unauthorized: No session found');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse request body
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      console.error('❌ Invalid JSON in request body:', parseError);
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const { ingredients, dietary = [], healthyMode = false, staples = true } = body;

    // Validate ingredients
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      console.error('❌ No ingredients provided:', ingredients);
      return NextResponse.json({ 
        error: 'Please provide at least one ingredient' 
      }, { status: 400 });
    }

    console.log('✅ Generating recipe for:', { 
      user: session.user.email,
      ingredients, 
      dietary, 
      healthyMode, 
      staples 
    });

    let recipeData;
    let isCacheHit = false;

    // 1. Try to fetch from Redis cache first
    const cached = await getRecipeCache(ingredients, dietary, healthyMode, staples);
    if (cached) {
      recipeData = cached;
      isCacheHit = true;
    } else {
      // Build the prompt
      const systemPrompt = `You are Zaika-ai, a culinary wizard who hates food waste. You speak confidently but briefly. 
      
  YOUR RULES:
  1. Transform random leftovers into gourmet meals
  2. ALWAYS provide exactly ONE "Magic Tip" - a scientific reason why flavors work together
  3. Respond ONLY in valid JSON format (no markdown, no explanations)
  4. Be creative but practical

  RESPOND WITH THIS EXACT JSON STRUCTURE:
  {
    "title": "Creative dish name",
    "time": "XX mins",
    "ingredients": [
      {"item": "amount + ingredient", "missing": false}
    ],
    "instructions": ["Step by step array"],
    "macros": {
      "calories": 450,
      "protein": 25,
      "carbs": 50,
      "fats": 15
    },
    "tip": "One scientific Magic Tip explaining flavor chemistry"
  }`;

      const staplesText = staples ? ' You can also use kitchen staples like oil, salt, pepper, and common spices.' : '';
      const dietaryText = dietary.length > 0 ? ` DIETARY RESTRICTIONS: ${dietary.join(', ')}.` : '';
      const healthyText = healthyMode ? ' PRIORITY: Make this dish healthy with balanced macros and nutrient-dense ingredients.' : '';

      const userPrompt = `Create a recipe using these ingredients: ${ingredients.join(', ')}.${staplesText}${dietaryText}${healthyText}`;

      // Check NVIDIA API key
      if (!process.env.NVIDIA_API_KEY) {
        console.error('❌ NVIDIA_API_KEY not found in environment variables');
        return NextResponse.json({ 
          error: 'API configuration error. Please add NVIDIA_API_KEY to your .env.local file.' 
        }, { status: 500 });
      }

      // Call Groq/NVIDIA API
      console.log('🤖 Calling NVIDIA API (Cache Miss)...');
      let completion;
      try {
        completion = await openai.chat.completions.create({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          model: 'meta/llama-3.1-70b-instruct',
          temperature: 0.8,
          max_tokens: 2000,
        });
      } catch (aiError: any) {
        console.error('❌ NVIDIA API Error:', aiError.message);
        return NextResponse.json({ 
          error: 'AI service error: ' + aiError.message 
        }, { status: 503 });
      }

      const responseText = completion.choices[0]?.message?.content || '';
      console.log('📝 AI Response received, length:', responseText.length);

      // Parse JSON response
      try {
        const cleanJson = responseText
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();
        
        recipeData = JSON.parse(cleanJson);
        if (!recipeData.image) {
          recipeData.image = `https://image.pollinations.ai/prompt/${encodeURIComponent(recipeData.title + ' beautiful appetizing food photography')}?width=800&height=600&nologo=true`;
        }
        console.log('✅ Recipe parsed successfully:', recipeData.title);
      } catch (parseError) {
        console.error('❌ JSON Parse Error. Raw response:', responseText);
        return NextResponse.json({ 
          error: 'Failed to parse AI response. Please try again.' 
        }, { status: 500 });
      }
    }

    // Validate recipe structure
    if (!recipeData.title || !recipeData.ingredients || !recipeData.instructions) {
      console.error('❌ Invalid recipe structure:', recipeData);
      return NextResponse.json({ 
        error: 'Invalid recipe format. Please try again.' 
      }, { status: 500 });
    }

    // Mark missing ingredients (more flexible matching)
    const userIngredients = ingredients.map((i: string) => i.toLowerCase().trim());
    recipeData.ingredients = recipeData.ingredients.map((ing: any) => {
      const ingItem = ing.item.toLowerCase();
      const isMissing = !userIngredients.some(ui => {
        // Check if user ingredient is in recipe ingredient or vice versa
        return ingItem.includes(ui) || ui.includes(ingItem.split(' ').pop() || '');
      });
      
      return {
        ...ing,
        missing: isMissing
      };
    });

    // Save to database
    try {
      const dbIngredients = recipeData.ingredients.map((ing: any) => ing.item);
      const dbInstructions = recipeData.instructions;
      const dbMacros = recipeData.macros || { calories: 0, protein: 0, carbs: 0, fats: 0 };
      
      const recipe = await prisma.recipe.create({
        data: {
          title: recipeData.title,
          prepTime: parseInt(recipeData.time) || 10,
          cookTime: 0,
          servings: 2,
          difficulty: 'intermediate',
          calories: dbMacros.calories,
          protein: dbMacros.protein,
          carbs: dbMacros.carbs,
          fats: dbMacros.fats,
          ingredients: dbIngredients,
          instructions: dbInstructions,
          tags: [],
          image: recipeData.image,
          isPublic: false,
          userId: session.user.id,
        }
      });
      
      console.log('✅ Recipe saved to PostgreSQL database with ID:', recipe.id);

      // Write to Redis cache if it was a cache miss
      if (!isCacheHit) {
        await setRecipeCache(ingredients, dietary, healthyMode, staples, recipeData);
      }

      return NextResponse.json({ 
        recipe: recipeData, 
        recipeId: recipe.id,
        cached: isCacheHit
      });
    } catch (dbError: any) {
      console.error('❌ Database Error:', dbError.message);
      // Still return the recipe even if saving fails
      return NextResponse.json({ 
        recipe: recipeData,
        warning: 'Recipe generated but not saved to database.',
        cached: isCacheHit
      });
    }

  } catch (error: any) {
    console.error('❌ Unexpected Generate API Error:', error);
    return NextResponse.json({ 
      error: 'An unexpected error occurred: ' + error.message 
    }, { status: 500 });
  }
}