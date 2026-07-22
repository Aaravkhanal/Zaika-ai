import OpenAI from 'openai';
import { AgentState } from './types';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

export async function runAuditor(state: AgentState): Promise<Partial<AgentState>> {
  console.log('🛡️ [Agent: Auditor] Auditing compiled meal plan for dietary compliance and safety...');

  if (!state.dietary || state.dietary.length === 0) {
    console.log('🛡️ [Agent: Auditor] No dietary restrictions specified. Skipping check.');
    return { isValid: true, critiqueFeedback: undefined };
  }

  const systemPrompt = `You are Zaika-ai's Allergen & Safety Auditor. Your job is to strictly review meal plan drafts for violations of dietary restrictions.

Your output must be JSON ONLY. DO NOT include markdown, code blocks, or extra text.

JSON Schema format to return:
{
  "valid": boolean,
  "critique": "If valid is false, explain EXACTLY which recipes/ingredients violated the rules, and what substitutions are required. If valid is true, this should be empty."
}

RULES:
- Be extremely strict.
- If Vegan is specified: Block any meat, chicken, pork, beef, fish, seafood, eggs, milk, cheese, butter, yogurt, cream, ghee, honey, or animal fats.
- If Keto is specified: Block high-carb ingredients like sugar, rice, potatoes, pasta, bread, flour, honey, beans, or corn.
- If Gluten-Free is specified: Block wheat, barley, rye, normal soy sauce, normal pasta, normal bread, or wheat flour.`;

  const userPrompt = `Audit this meal plan draft:
${JSON.stringify(state.draftPlan, null, 2)}

Required dietary constraints: ${state.dietary.join(', ')}`;

  const completion = await openai.chat.completions.create({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    model: 'meta/llama-3.1-70b-instruct',
    temperature: 0, // Strict, deterministic auditing
    max_tokens: 500,
  });

  const content = completion.choices[0]?.message?.content || '{}';
  const cleanJson = content.replace(/```json\n?|```/g, '').trim();
  const auditResult = JSON.parse(cleanJson);

  console.log(`🛡️ [Agent: Auditor] Audit completed. Is valid: ${auditResult.valid}`);
  if (!auditResult.valid) {
    console.warn(`⚠️ [Agent: Auditor] VIOLATION FOUND: ${auditResult.critique}`);
  }

  return {
    isValid: auditResult.valid,
    critiqueFeedback: auditResult.valid ? undefined : auditResult.critique,
  };
}
