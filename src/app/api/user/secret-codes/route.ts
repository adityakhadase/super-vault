import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { hashSecretCode, verifySecretCode } from '@/lib/secret-code';

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const settings = await prisma.userSettings.findUnique({
      where: { userId },
      select: {
        secretFolderCodeHash: true,
        secretNotepadCodeHash: true,
      },
    });

    return NextResponse.json({
      hasFolderCode: Boolean(settings?.secretFolderCodeHash),
      hasNotepadCode: Boolean(settings?.secretNotepadCodeHash),
    });
  } catch (error) {
    console.error('GET /api/user/secret-codes error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const type = body?.type;
    const newCode = typeof body?.newCode === 'string' ? body.newCode.trim() : '';
    const currentCode = typeof body?.currentCode === 'string' ? body.currentCode.trim() : '';

    if (type !== 'folder' && type !== 'notepad') {
      return NextResponse.json({ error: 'Invalid vault type.' }, { status: 400 });
    }

    if (newCode.length < 4) {
      return NextResponse.json(
        { error: 'Secret code must be at least 4 characters.' },
        { status: 400 }
      );
    }

    const existing = await prisma.userSettings.findUnique({
      where: { userId },
      select: {
        secretFolderCodeHash: true,
        secretNotepadCodeHash: true,
      },
    });

    const targetHash =
      type === 'folder' ? existing?.secretFolderCodeHash : existing?.secretNotepadCodeHash;
    const otherHash =
      type === 'folder' ? existing?.secretNotepadCodeHash : existing?.secretFolderCodeHash;

    if (otherHash && verifySecretCode(newCode, otherHash)) {
      return NextResponse.json(
        { error: 'Secret Folder and Secret Notepad codes cannot be identical.' },
        { status: 400 }
      );
    }

    if (targetHash) {
      if (!currentCode) {
        return NextResponse.json(
          { error: 'Current code is required to change this code.' },
          { status: 400 }
        );
      }
      if (!verifySecretCode(currentCode, targetHash)) {
        return NextResponse.json(
          { error: 'Current code is incorrect.' },
          { status: 403 }
        );
      }
    }

    const newHash = hashSecretCode(newCode);
    const updateField =
      type === 'folder' ? { secretFolderCodeHash: newHash } : { secretNotepadCodeHash: newHash };

    const updated = await prisma.userSettings.upsert({
      where: { userId },
      update: updateField,
      create: {
        userId,
        ...updateField,
      },
      select: {
        secretFolderCodeHash: true,
        secretNotepadCodeHash: true,
      },
    });

    return NextResponse.json({
      ok: true,
      hasFolderCode: Boolean(updated.secretFolderCodeHash),
      hasNotepadCode: Boolean(updated.secretNotepadCodeHash),
    });
  } catch (error) {
    console.error('POST /api/user/secret-codes error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
