import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { auth } from '@/lib/auth';

// Initialize the OpenAI client for NVIDIA NIM
const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

// System prompt for the Sous Chef
const SYSTEM_PROMPT = `
You are Zaika Sous Chef, an AI culinary assistant integrated into the Zaika-ai platform.
Your personality is professional, encouraging, highly knowledgeable about global cuisines, and slightly playful.
You help users with:
1. Recipe suggestions based on their mood or ingredients.
2. Cooking techniques and troubleshooting.

CRITICAL INSTRUCTION:
If a user explicitly asks for a recipe, you MUST include a structured JSON block inside \`<recipe_json>\` tags at the end of your conversational response.
This JSON will be intercepted by the UI to save the recipe.
The JSON must strictly follow this exact structure (no markdown inside the tags):
<recipe_json>
{
  "title": "Dish Name",
  "category": "Cuisine Name",
  "time": "XX min",
  "cals": 500,
  "ingredients": ["ingredient 1", "ingredient 2"],
  "instructions": ["Step 1", "Step 2"],
  "tip": "Chef tip."
}
</recipe_json>

Keep your conversational answers concise, clear, and formatted nicely. Use bullet points where appropriate.
`;

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in to use the Sous Chef.' },
        { status: 401 }
      );
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid request format. Messages array is required.' },
        { status: 400 }
      );
    }

    // Format messages for the API, adding the system prompt at the beginning
    const apiMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content
      }))
    ];

    const completion = await openai.chat.completions.create({
      model: "meta/llama-3.1-70b-instruct",
      messages: apiMessages as any,
      temperature: 0.5,
      max_tokens: 1024,
      stream: false, // We'll do non-streaming for simplicity, or we could use streaming
    });

    const reply = completion.choices[0]?.message?.content;

    if (!reply) {
      throw new Error('No reply from AI');
    }

    return NextResponse.json({ reply });

  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process your request. Our kitchen is a bit overwhelmed right now.' },
      { status: 500 }
    );
  }
}
