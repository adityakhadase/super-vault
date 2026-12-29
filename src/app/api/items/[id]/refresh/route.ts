import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { isGenericInstagramTitle, persistInstagramThumbnailToSupabase, scrapeInstagramMetadata } from '@/lib/instagram';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const existingItem = await prisma.item.findFirst({
      where: { id, userId },
    });

    if (!existingItem) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    if (!existingItem.url.includes('instagram.com')) {
      return NextResponse.json(existingItem);
    }

    const igData = await scrapeInstagramMetadata(existingItem.url);

    const updateData: { title?: string; thumbnailUrl?: string | null } = {};
    if (!isGenericInstagramTitle(igData.title)) {
      updateData.title = igData.title;
    }
    if (igData.thumbnailUrl) {
      const permanentUrl = await persistInstagramThumbnailToSupabase({
        imageUrl: igData.thumbnailUrl,
        userId,
        itemId: existingItem.id,
      });
      if (permanentUrl) {
        updateData.thumbnailUrl = permanentUrl;
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(existingItem);
    }

    const updated = await prisma.item.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Refresh metadata error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
