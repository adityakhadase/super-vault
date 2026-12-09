import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const { categoryId, title, tagLabel, tagColor, thumbnailUrl } = await request.json();

    const existingItem = await prisma.item.findFirst({
      where: { id, userId },
      select: { id: true }
    });

    if (!existingItem) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const updateData: {
      categoryId?: string;
      title?: string;
      tagLabel?: string | null;
      tagColor?: string | null;
      thumbnailUrl?: string | null;
    } = {};

    if (categoryId !== undefined) {
      if (!categoryId || typeof categoryId !== 'string') {
        return NextResponse.json({ error: 'Invalid category ID' }, { status: 400 });
      }
      const targetCategory = await prisma.category.findFirst({
        where: { id: categoryId, userId },
        select: { id: true }
      });
      if (!targetCategory) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
      }
      updateData.categoryId = categoryId;
    }

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return NextResponse.json({ error: 'Title cannot be empty' }, { status: 400 });
      }
      updateData.title = title.trim();
    }

    if (tagLabel !== undefined) {
      updateData.tagLabel = typeof tagLabel === 'string' && tagLabel.trim() ? tagLabel.trim() : null;
    }

    if (tagColor !== undefined) {
      updateData.tagColor = typeof tagColor === 'string' && tagColor.trim() ? tagColor.trim() : null;
    }

    if (thumbnailUrl !== undefined) {
      updateData.thumbnailUrl = typeof thumbnailUrl === 'string' && thumbnailUrl.trim() ? thumbnailUrl.trim() : null;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    const item = await prisma.item.update({
      where: { id },
      data: updateData
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const deleted = await prisma.item.deleteMany({
      where: { id, userId }
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
