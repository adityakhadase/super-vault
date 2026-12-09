import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { secretFolderCode, secretNotepadCode } = await request.json();
    const updateData: { secretFolderCode?: string; secretNotepadCode?: string } = {};
    if (typeof secretFolderCode === 'string') updateData.secretFolderCode = secretFolderCode;
    if (typeof secretNotepadCode === 'string') updateData.secretNotepadCode = secretNotepadCode;

    let config = await prisma.vaultConfig.findFirst({ where: { userId } });
    if (!config) {
      config = await prisma.vaultConfig.create({
        data: { userId, ...updateData }
      });
    } else {
      config = await prisma.vaultConfig.update({
        where: { id: config.id },
        data: updateData
      });
    }

    return NextResponse.json(config);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
