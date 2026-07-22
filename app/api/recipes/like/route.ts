import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { recipeId } = await req.json();

    if (!recipeId) {
      return NextResponse.json({ error: 'Recipe ID required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { likedRecipes: { select: { id: true } } }
    });

    const recipe = await prisma.recipe.findUnique({
      where: { id: recipeId }
    });

    if (!recipe) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const hasLiked = user.likedRecipes.some(r => r.id === recipeId);

    if (hasLiked) {
      // Unlike
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          likedRecipes: {
            disconnect: { id: recipeId }
          }
        }
      });
      
      const updatedRecipe = await prisma.recipe.update({
        where: { id: recipeId },
        data: { likes: { decrement: 1 } }
      });

      console.log(`👎 User ${user.email} unliked recipe: ${recipe.title}`);

      return NextResponse.json({
        liked: false,
        likes: Math.max(0, updatedRecipe.likes),
        message: 'Recipe unliked'
      });
    } else {
      // Like
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          likedRecipes: {
            connect: { id: recipeId }
          }
        }
      });
      
      const updatedRecipe = await prisma.recipe.update({
        where: { id: recipeId },
        data: { likes: { increment: 1 } }
      });

      console.log(`👍 User ${user.email} liked recipe: ${recipe.title}`);

      return NextResponse.json({
        liked: true,
        likes: updatedRecipe.likes,
        message: 'Recipe liked'
      });
    }
  } catch (error: any) {
    console.error('❌ Like/Unlike error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}