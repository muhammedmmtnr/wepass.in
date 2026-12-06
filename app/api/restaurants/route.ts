import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getAuthSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized. Please sign in.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) {
      return NextResponse.json({ error: 'Queue name is required.' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, email: true, phone: true, status: true },
    });
    if (!user || user.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'Account is unavailable.' }, { status: 403 });
    }

    let baseSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!baseSlug) baseSlug = 'queue';

    let slug = baseSlug;
    let counter = 1;
    while (await prisma.restaurant.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const restaurant = await prisma.$transaction(async (tx) => {
      const created = await tx.restaurant.create({
        data: {
          name,
          slug,
          category: 'General',
          ownerId: user.id,
          phone: user.phone,
          email: user.email,
          status: 'ACTIVE',
          isQueueOpen: true,
        },
      });

      await tx.qRConfiguration.create({
        data: {
          restaurantId: created.id,
          permanentUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/r/${created.slug}`,
        },
      });

      await tx.table.createMany({
        data: [
          { restaurantId: created.id, tableNumber: 'T-01', capacity: 2, section: 'MAIN' },
          { restaurantId: created.id, tableNumber: 'T-02', capacity: 4, section: 'MAIN' },
        ],
      });

      return created;
    });

    return NextResponse.json({ success: true, restaurant }, { status: 201 });
  } catch (error) {
    console.error('Create queue failed:', error);
    return NextResponse.json({ error: 'Unable to create the queue.' }, { status: 500 });
  }
}
