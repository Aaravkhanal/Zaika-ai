import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET - Fetch shopping list
export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let list = await prisma.shoppingList.findUnique({ where: { userId: session.user.id } });

    if (!list) {
      list = await prisma.shoppingList.create({ data: { userId: session.user.id, items: [] } });
    }

    return NextResponse.json({ items: list.items });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - Add item
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { item } = await req.json();

    if (!item || typeof item !== 'string') {
      return NextResponse.json({ error: 'Valid item required' }, { status: 400 });
    }

    const list = await prisma.shoppingList.findUnique({ where: { userId: session.user.id } });
    let items = list?.items || [];
    if (!items.includes(item)) {
      items = [...items, item];
    }

    const updatedList = await prisma.shoppingList.upsert({
      where: { userId: session.user.id },
      create: { userId: session.user.id, items: [item] },
      update: { items }
    });

    return NextResponse.json({ items: updatedList.items });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - Remove item
export async function DELETE(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const item = searchParams.get('item');

    if (!item) {
      return NextResponse.json({ error: 'Item parameter required' }, { status: 400 });
    }

    const list = await prisma.shoppingList.findUnique({ where: { userId: session.user.id } });
    if (!list) {
      return NextResponse.json({ items: [] });
    }

    const items = list.items.filter(i => i !== item);

    const updatedList = await prisma.shoppingList.update({
      where: { userId: session.user.id },
      data: { items }
    });

    return NextResponse.json({ items: updatedList.items });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}