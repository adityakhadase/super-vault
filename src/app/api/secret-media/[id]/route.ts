import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id } = await params;
    const media = await prisma.secretMedia.findFirst({
      where: { id, userId }
    });

    if (!media) {
      return new NextResponse('Not found', { status: 404 });
    }

    const { data, error } = await supabase.storage
      .from('vault-secret')
      .createSignedUrl(media.fileUrl, 60 * 60);

    if (error || !data) {
      console.error('Supabase signed URL error:', error);
      return new NextResponse('File not accessible', { status: 500 });
    }

    return NextResponse.redirect(data.signedUrl);
  } catch (error) {
    console.error(error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const media = await prisma.secretMedia.findFirst({
      where: { id, userId }
    });

    if (media) {
      const { error } = await supabase.storage
        .from('vault-secret')
        .remove([media.fileUrl]);

      if (error) console.error('Supabase delete error:', error);

      await prisma.secretMedia.delete({
        where: { id }
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
