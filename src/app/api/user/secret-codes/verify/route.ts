import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { verifySecretCode } from '@/lib/secret-code';

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const code = typeof body?.code === 'string' ? body.code.trim() : '';

    if (!code) {
      return NextResponse.json({ match: null });
    }

    const settings = await prisma.userSettings.findUnique({
      where: { userId },
      select: {
        secretFolderCodeHash: true,
        secretNotepadCodeHash: true,
      },
    });

    if (
      settings?.secretFolderCodeHash &&
      verifySecretCode(code, settings.secretFolderCodeHash)
    ) {
      return NextResponse.json({ match: 'folder' });
    }

    if (
      settings?.secretNotepadCodeHash &&
      verifySecretCode(code, settings.secretNotepadCodeHash)
    ) {
      return NextResponse.json({ match: 'notepad' });
    }

    return NextResponse.json({ match: null });
  } catch (error) {
    console.error('POST /api/user/secret-codes/verify error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
