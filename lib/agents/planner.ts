import OpenAI from 'openai';
import { AgentState } from './types';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

export async function runPlanner(state: AgentState): Promise<Partial<AgentState>> {
  console.log('📋 [Agent: Planner] Decomposing meal prep milestones...');

  const systemPrompt = `You are Zaika-ai's Lead Meal Planner. Your job is to decompose bulk ingredients and dietary settings into a cohesive culinary theme and high-level meal concepts.

Your output must be JSON ONLY. DO NOT include markdown, code blocks, or extra text.

JSON Schema format to return:
{
  "theme": "A creative title representing the week's vibe (e.g. 'South Asian Fiesta')",
  "recipes": [
    {
      "day": 1,
      "title": "Dish name",
      "desc": "Short description of the recipe concept, flavor profile, and how Sunday prep is reused."
    }
  ]
}

CONSTRAINTS:
- Plan exactly ${state.days} recipe concepts.
- Accommodate dietary rules: ${state.dietary.join(', ') || 'None'}.
- Reflect cooking experience: ${state.cookingLevel}.`;

  const userPrompt = `Create a ${state.days}-day meal prep outline using: ${state.ingredients.join(', ')}.`;

  const completion = await openai.chat.completions.create({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    model: 'meta/llama-3.1-70b-instruct',
    temperature: 0.6,
    max_tokens: 1000,
  });

  const content = completion.choices[0]?.message?.content || '{}';
  const cleanJson = content.replace(/```json\n?|```/g, '').trim();
  const plannerOutline = JSON.parse(cleanJson);

  console.log(`📋 [Agent: Planner] Completed. Theme: "${plannerOutline.theme}"`);
  return { plannerOutline };
}
