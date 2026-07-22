import OpenAI from 'openai';
import { AgentState } from './types';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

export async function runCompiler(state: AgentState): Promise<Partial<AgentState>> {
  console.log('🤖 [Agent: Compiler] Compiling meal prep recipes and Sunday build instructions...');

  const systemPrompt = `You are Zaika-ai's Batch Compiler. Your job is to transform a high-level meal prep outline into a complete, structured "Build Once, Eat All Week" system.

Your output must be JSON ONLY. DO NOT include markdown, code blocks, or extra text.

JSON Schema format to return:
{
  "batch_title": "Creative batch name (e.g., 'The Mediterranean Stack')",
  "total_prep_time": "XX mins",
  "build_phase": [
    {
      "task": "What to do (e.g., 'Roast all chicken thighs')",
      "duration": "XX mins",
      "temp": "Temperature/setting (e.g., '200°C' or 'Medium heat')",
      "why": "Engineering reason (e.g., 'Creates reusable protein base')"
    }
  ],
  "runtime_phase": [
    {
      "day": 1,
      "title": "Day 1 meal name",
      "time": "XX mins assembly",
      "instructions": ["Step-by-step array for quick assembly"],
      "macros": {
        "calories": 450,
        "protein": 30,
        "carbs": 40,
        "fats": 15
      }
    }
  ],
  "storage_tip": "One critical storage/reheating tip"
}

CONSTRAINTS:
- Plan exactly ${state.days} recipes.
- Respect outline theme: "${state.plannerOutline?.theme}".
- Respect dietary rules: ${state.dietary.join(', ') || 'None'}.`;

  let userPrompt = `Compile a meal plan based on this outline:
${JSON.stringify(state.plannerOutline, null, 2)}

Bulk ingredients provided: ${state.ingredients.join(', ')}.`;

  if (state.critiqueFeedback) {
    console.log(`🔄 [Agent: Compiler] Self-critique feedback received (Attempt ${state.violationsCount + 1}): "${state.critiqueFeedback}"`);
    userPrompt += `

⚠️ IMPORTANT CRITIQUE FROM PREVIOUS ATTEMPT:
"${state.critiqueFeedback}"
Modify your compilation to strictly fix this issue.`;
  }

  const completion = await openai.chat.completions.create({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    model: 'meta/llama-3.1-70b-instruct',
    temperature: 0.7,
    max_tokens: 3000,
  });

  const content = completion.choices[0]?.message?.content || '{}';
  const cleanJson = content.replace(/```json\n?|```/g, '').trim();
  const draftPlan = JSON.parse(cleanJson);

  // Inject Pollinations AI images
  if (Array.isArray(draftPlan.runtime_phase)) {
    draftPlan.runtime_phase = draftPlan.runtime_phase.map((recipe: any) => {
      if (!recipe.image) {
        recipe.image = `https://image.pollinations.ai/prompt/${encodeURIComponent(recipe.title + ' beautiful appetizing food photography')}?width=800&height=600&nologo=true`;
      }
      return recipe;
    });
  }

  console.log(`🤖 [Agent: Compiler] Completed. Compiled title: "${draftPlan.batch_title}"`);
  return { draftPlan };
}
