import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'No prompt provided' }, { status: 400 });
    }

    const systemPrompt = `You are Zaika AI, an expert culinary assistant. 
You are given a mood or feeling. You must suggest 3 completely unique and creative dishes that perfectly match this mood.
Respond ONLY in valid JSON format as an array of objects.
Do not wrap the array in an object.
Example:
[
  {
    "title": "Dish name",
    "time": "25 mins",
    "description": "Short explanation of why it fits the mood",
    "calories": 400
  }
]
`;

    const completion = await openai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      model: 'meta/llama-3.1-70b-instruct',
      temperature: 0.9,
      max_tokens: 1500,
    });

    const responseText = completion.choices[0]?.message?.content || '';
    
    // Clean markdown
    const cleanJson = responseText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
      
    const recipes = JSON.parse(cleanJson);
    
    return NextResponse.json({ recipes });
  } catch (error: any) {
    console.error('Mood API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
