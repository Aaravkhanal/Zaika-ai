import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redis } from '@/lib/upstash';

// Use Edge runtime for long-lived streaming connections
export const runtime = 'nodejs'; // or 'edge' if Prisma allows, but prisma-adapter-pg needs nodejs usually. Next.js handles node streams fine.

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const userId = session.user.id;

    // Use a TransformStream to send SSE messages
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        async start(controller) {
            const sendEvent = (data: any) => {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
            };

            // Inform client stream is opened
            sendEvent({ status: 'connected', step: 'initializing' });

            let isCompleted = false;
            let lastStep = '';
            let attempts = 0;
            const maxAttempts = 120; // ~ 2 minutes at 1s intervals

            while (!isCompleted && attempts < maxAttempts) {
                try {
                    // Check if plan is successfully saved to Prisma
                    const plan = await prisma.batchPlan.findUnique({
                        where: { id },
                    });

                    if (plan && plan.userId === userId) {
                        sendEvent({ status: 'completed', plan });
                        isCompleted = true;
                        break;
                    }

                    // Not completed, poll Redis for step updates
                    const step = await redis.get(`job:status:${id}`);
                    
                    if (step && step !== lastStep) {
                        sendEvent({ status: 'pending', step });
                        lastStep = typeof step === 'string' ? step : String(step);
                    }

                } catch (error: any) {
                    console.error('SSE Polling Error:', error);
                }

                attempts++;
                // Wait 1 second before next poll
                await new Promise(resolve => setTimeout(resolve, 1000));
            }

            if (!isCompleted) {
                sendEvent({ status: 'error', message: 'Compilation timed out' });
            }

            controller.close();
        }
    });

    return new NextResponse(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            'Connection': 'keep-alive',
        },
    });
}
