import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { code } = await request.json();

    const config = await prisma.vaultConfig.findFirst({ where: { userId } });
    if (code !== (config?.secretFolderCode ?? '192006')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let secretCategory = await prisma.category.findFirst({
      where: { userId, isSecret: true },
      include: { items: { where: { userId }, orderBy: { createdAt: 'desc' } } }
    });

    if (!secretCategory) {
      secretCategory = await prisma.category.create({
        data: {
          userId,
          name: 'Secret Vault',
          slug: 'secret-vault',
          isSecret: true
        },
        include: { items: true }
      });
    }

    return NextResponse.json(secretCategory);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
