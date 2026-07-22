import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET - Fetch user's recipes or public recipes
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    let recipes;
    if (type === 'public') {
      recipes = await prisma.recipe.findMany({
        where: { isPublic: true },
        include: { user: { select: { name: true, image: true, avatar: true } } },
        orderBy: { createdAt: 'desc' },
        take: 50
      });
    } else if (session?.user) {
      recipes = await prisma.recipe.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' }
      });
    } else {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json({ recipes });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - Save recipe to user's cookbook
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const recipeData = await req.json();
    
    // Omit fields we don't want to copy blindly
    const { id, userId, user, likedByUsers, createdAt, updatedAt, _id, ...dataToCopy } = recipeData;

    const newRecipe = await prisma.recipe.create({
      data: {
        ...dataToCopy,
        userId: session.user.id,
        isPublic: false,
        likes: 0,
      }
    });

    return NextResponse.json({ recipe: newRecipe }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH - Update recipe
export async function PATCH(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { recipeId, updates } = await req.json();

    if (!recipeId) {
      return NextResponse.json({ error: 'Recipe ID required' }, { status: 400 });
    }

    // Verify ownership
    const existing = await prisma.recipe.findUnique({ where: { id: recipeId } });
    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: 'Recipe not found or unauthorized' }, { status: 404 });
    }

    const recipe = await prisma.recipe.update({
      where: { id: recipeId },
      data: updates
    });

    return NextResponse.json({ recipe });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - Delete recipe
export async function DELETE(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const recipeId = searchParams.get('id');

    if (!recipeId) {
      return NextResponse.json({ error: 'Recipe ID required' }, { status: 400 });
    }

    const result = await prisma.recipe.deleteMany({
      where: {
        id: recipeId,
        userId: session.user.id
      }
    });

    if (result.count === 0) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}