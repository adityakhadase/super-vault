import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { auth, currentUser } from '@clerk/nextjs/server';
import VaultDashboard from '@/components/VaultDashboard';
import { prisma } from '@/lib/prisma';

export const revalidate = 0; // Disable caching for now to always get fresh items

const LEGACY_OWNER_EMAIL = 'aditya975081543@gmail.com';

async function DashboardLoader() {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }

  const user = await currentUser();
  const primaryEmail =
    user?.primaryEmailAddress?.emailAddress ??
    user?.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress;

  // One-time legacy data claim for the primary account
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

  const categories = await prisma.category.findMany({
    where: { userId },
    include: {
      items: {
        where: { userId },
        orderBy: { createdAt: 'desc' },
      },
    },
    orderBy: [
      { orderIndex: 'asc' },
      { name: 'asc' },
    ],
  });

  let config = await prisma.vaultConfig.findFirst({ where: { userId } });
  if (!config) {
    config = await prisma.vaultConfig.create({
      data: { userId, secretFolderCode: '192006', secretNotepadCode: '345' },
    });
  }

  const hasSecretCategory = categories.some((c) => c.isSecret);
  if (!hasSecretCategory) {
    const newSecret = await prisma.category.create({
      data: { userId, name: 'Secure Vault', slug: 'secure-vault', isSecret: true },
      include: { items: true },
    });
    categories.push(newSecret);
  }

  const secretNotes = await prisma.secretNote.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
  });
  const secretMedia = await prisma.secretMedia.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
  const credentials = await prisma.credential.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
  const contacts = await prisma.contact.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });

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

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#f9f9fb] text-sm text-zinc-500">Loading Super Vault...</div>}>
        <DashboardLoader />
      </Suspense>
    </main>
  );
}
