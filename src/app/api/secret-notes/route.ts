import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const notes = await prisma.secretNote.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' }
    });
    return NextResponse.json(notes);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    let note;
    if (data.id) {
      const existing = await prisma.secretNote.findFirst({
        where: { id: data.id, userId },
        select: { id: true }
      });
      if (!existing) {
        return NextResponse.json({ error: 'Note not found' }, { status: 404 });
      }
      note = await prisma.secretNote.update({
        where: { id: data.id },
        data: { title: data.title, content: data.content }
      });
    } else {
      note = await prisma.secretNote.create({
        data: { userId, title: data.title || 'New Note', content: data.content || '' }
      });
    }

    return NextResponse.json(note);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
