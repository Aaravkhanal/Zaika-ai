import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redis } from '@/lib/upstash';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Await params for Next.js 16 compatibility
    const { id } = await params;

    const plan = await prisma.batchPlan.findUnique({
      where: { id },
    });

    if (plan && plan.userId === session.user.id) {
      return NextResponse.json({ status: 'completed', plan });
    }

    // Fetch current active agent compilation stage from Redis
    const step = await redis.get(`job:status:${id}`);

    return NextResponse.json({ 
      status: 'pending', 
      step: step || 'initializing' 
    });
  } catch (error: any) {
    console.error('Job polling error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
