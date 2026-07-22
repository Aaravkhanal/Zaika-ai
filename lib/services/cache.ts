import { redis } from '@/lib/upstash';
import crypto from 'crypto';

function generateRecipeCacheKey(
  ingredients: string[],
  dietary: string[],
  healthyMode: boolean,
  staples: boolean
): string {
  // Sort array values to ensure order-agnostic deterministic keying
  const sortedIngredients = [...ingredients].map(i => i.toLowerCase().trim()).sort();
  const sortedDietary = [...dietary].map(d => d.toLowerCase().trim()).sort();

  const rawKeyData = JSON.stringify({
    ingredients: sortedIngredients,
    dietary: sortedDietary,
    healthyMode,
    staples,
  });

  const hash = crypto.createHash('sha256').update(rawKeyData).digest('hex');
  return `recipe:cache:${hash}`;
}

export async function getRecipeCache(
  ingredients: string[],
  dietary: string[],
  healthyMode: boolean,
  staples: boolean
): Promise<any | null> {
  try {
    const cacheKey = generateRecipeCacheKey(ingredients, dietary, healthyMode, staples);
    console.log(`🔍 Checking Redis cache for key: ${cacheKey}`);
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      console.log('🎉 Cache HIT!');
      return cachedData;
    }
    console.log('💨 Cache MISS.');
    return null;
  } catch (error) {
    console.error('❌ Cache service fetch error:', error);
    return null; // Fail-soft (continue to query database/LLM on redis fail)
  }
}

export async function setRecipeCache(
  ingredients: string[],
  dietary: string[],
  healthyMode: boolean,
  staples: boolean,
  recipeData: any
): Promise<void> {
  try {
    const cacheKey = generateRecipeCacheKey(ingredients, dietary, healthyMode, staples);
    console.log(`💾 Writing to Redis cache: ${cacheKey}`);
    // Cache for 24 hours (86400 seconds)
    await redis.set(cacheKey, recipeData, { ex: 86400 });
  } catch (error) {
    console.error('❌ Cache service write error:', error);
  }
}
