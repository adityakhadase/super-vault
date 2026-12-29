import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { auth, currentUser } from '@clerk/nextjs/server';
import VaultDashboard from '@/components/VaultDashboard';
import { DashboardSkeleton } from '@/components/vault/dashboard-skeleton';
import { prisma } from '@/lib/prisma';

export const revalidate = 0;

const LEGACY_OWNER_EMAIL = 'aditya975081543@gmail.com';

async function withDbRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : '';
      const code = (err as { code?: string } | null)?.code;
      const isTransient = code === 'P1001' || msg.includes("Can't reach database server");
      if (!isTransient || attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 700));
    }
  }
  throw lastError;
}

async function DashboardLoader() {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }

  // Only invoke Clerk currentUser() + legacy claim if unclaimed rows actually exist
  const hasUnclaimed = await withDbRetry(() =>
    prisma.category.findFirst({
      where: { userId: null },
      select: { id: true },
    })
  );

  if (hasUnclaimed) {
    const user = await currentUser();
    const primaryEmail =
      user?.primaryEmailAddress?.emailAddress ??
      user?.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress;

    if (primaryEmail?.toLowerCase() === LEGACY_OWNER_EMAIL) {
      await prisma.$transaction([
        prisma.category.updateMany({ where: { userId: null }, data: { userId } }),
        prisma.item.updateMany({ where: { userId: null }, data: { userId } }),
        prisma.secretNote.updateMany({ where: { userId: null }, data: { userId } }),
        prisma.credential.updateMany({ where: { userId: null }, data: { userId } }),
        prisma.contact.updateMany({ where: { userId: null }, data: { userId } }),
        prisma.secretMedia.updateMany({ where: { userId: null }, data: { userId } }),
        prisma.vaultConfig.updateMany({ where: { userId: null }, data: { userId } }),
      ]);
    }
  }

  const [
    categories,
    existingConfig,
    secretNotes,
    secretMedia,
    credentials,
    contacts,
  ] = await withDbRetry(() =>
    Promise.all([
      prisma.category.findMany({
        where: { userId },
        select: {
          id: true,
          name: true,
          slug: true,
          isSecret: true,
          orderIndex: true,
          items: {
            where: { userId },
            select: {
              id: true,
              url: true,
              title: true,
              thumbnailUrl: true,
              platform: true,
              categoryId: true,
              isLocal: true,
              fileSize: true,
              fileType: true,
              tagLabel: true,
              tagColor: true,
            },
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: [
          { orderIndex: 'asc' },
          { name: 'asc' },
        ],
      }),
      prisma.vaultConfig.findFirst({
        where: { userId },
        select: { id: true, secretFolderCode: true, secretNotepadCode: true },
      }),
      prisma.secretNote.findMany({
        where: { userId },
        select: { id: true, title: true, content: true, updatedAt: true },
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.secretMedia.findMany({
        where: { userId },
        select: { id: true, type: true, fileUrl: true, caption: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.credential.findMany({
        where: { userId },
        select: { id: true, website: true, username: true, password: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.contact.findMany({
        where: { userId },
        select: { id: true, name: true, phone: true, email: true, location: true },
        orderBy: { createdAt: 'desc' },
      }),
    ])
  );

  const hasSecretCategory = categories.some((c) => c.isSecret);
  const [config, newSecretCategory] = await Promise.all([
    existingConfig
      ? Promise.resolve(existingConfig)
      : prisma.vaultConfig.create({
          data: { userId, secretFolderCode: '192006', secretNotepadCode: '345' },
          select: { id: true, secretFolderCode: true, secretNotepadCode: true },
        }),
    hasSecretCategory
      ? Promise.resolve(null)
      : prisma.category.create({
          data: { userId, name: 'Secure Vault', slug: 'secure-vault', isSecret: true },
          select: {
            id: true,
            name: true,
            slug: true,
            isSecret: true,
            orderIndex: true,
            items: {
              select: {
                id: true,
                url: true,
                title: true,
                thumbnailUrl: true,
                platform: true,
                categoryId: true,
                isLocal: true,
                fileSize: true,
                fileType: true,
                tagLabel: true,
                tagColor: true,
              },
            },
          },
        }),
  ]);

  if (newSecretCategory) {
    categories.push(newSecretCategory);
  }

  return (
    <VaultDashboard
      initialCategories={categories}
      initialConfig={config}
      initialSecretNotes={secretNotes}
      initialSecretMedia={secretMedia}
      initialCredentials={credentials}
      initialContacts={contacts}
    />
  );
}

export default function DashboardPage() {
  return (
    <main>
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardLoader />
      </Suspense>
    </main>
  );
}
