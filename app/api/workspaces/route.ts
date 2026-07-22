import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const workspaces = await prisma.workspace.findMany({
            where: {
                members: {
                    some: {
                        userId: session.user.id
                    }
                }
            },
            include: {
                members: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true,
                                image: true
                            }
                        }
                    }
                },
                subscriptions: true
            }
        });

        return NextResponse.json({ workspaces });
    } catch (error: any) {
        console.error('Workspace fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch workspaces' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { name } = await req.json();

        if (!name || typeof name !== 'string') {
            return NextResponse.json({ error: 'Invalid workspace name' }, { status: 400 });
        }

        const workspace = await prisma.workspace.create({
            data: {
                name,
                members: {
                    create: {
                        userId: session.user.id,
                        role: 'OWNER'
                    }
                }
            }
        });

        return NextResponse.json({ workspace }, { status: 201 });
    } catch (error: any) {
        console.error('Workspace creation error:', error);
        return NextResponse.json({ error: 'Failed to create workspace' }, { status: 500 });
    }
}
