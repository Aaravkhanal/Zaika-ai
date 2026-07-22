import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { likedRecipes: { select: { id: true } } }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const likedRecipeIds = user.likedRecipes.map(r => r.id);

    return NextResponse.json({ likedRecipes: likedRecipeIds });
  } catch (error: any) {
    console.error('❌ Get liked recipes error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}