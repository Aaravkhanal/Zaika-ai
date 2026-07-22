import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { inngest } from '@/lib/inngest/client';

export async function POST(req: NextRequest) {
  try {
    // ============ AUTHENTICATION ============
    const session = await auth();

    if (!session?.user) {
      console.error('❌ Unauthorized: No session found');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // ============ PARSE REQUEST ============
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      console.error('❌ Invalid JSON in request body:', parseError);
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const {
      ingredients,
      days = 3,           // Default: 3-day meal prep
      dietary = [],       // Dietary restrictions
      cookingLevel = 'intermediate' // beginner | intermediate | advanced
    } = body;

    // ============ VALIDATE INPUTS ============
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      console.error('❌ No ingredients provided:', ingredients);
      return NextResponse.json({
        error: 'Please provide at least one ingredient'
      }, { status: 400 });
    }

    if (days < 2 || days > 5) {
      return NextResponse.json({
        error: 'Days must be between 2 and 5'
      }, { status: 400 });
    }

    console.log('✅ Triggering batch background compile for:', {
      user: session.user.email,
      ingredientsCount: ingredients.length,
      days,
      dietary,
      cookingLevel
    });

    // Generate unique ID before worker execution
    const planId = crypto.randomUUID();

    // Trigger Inngest queue background job
    await inngest.send({
      name: 'culinary/batch.compile',
      data: {
        planId,
        ingredients,
        days,
        dietary,
        cookingLevel,
        userId: session.user.id,
      },
    });

    console.log('🚀 Background compile job queued successfully. Job ID / Plan ID:', planId);

    return NextResponse.json({
      success: true,
      jobId: planId,
      status: 'pending',
      meta: {
        user: session.user.email,
        ingredients: ingredients.length,
        days,
        triggered_at: new Date().toISOString()
      }
    });

  } catch (error: any) {
    console.error('❌ Unexpected Batch API Trigger Error:', error);
    return NextResponse.json({
      error: 'An unexpected error occurred: ' + error.message
    }, { status: 500 });
  }
}