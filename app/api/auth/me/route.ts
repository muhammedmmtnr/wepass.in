import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const session = await getAuthSession(req);
    if (!session) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        ownedRestaurants: {
          select: {
            id: true,
            name: true,
            slug: true,
            category: true,
            status: true,
            isQueueOpen: true,
          },
        },
        staffProfiles: {
          select: {
            restaurantId: true,
            role: true,
            restaurant: {
              select: {
                id: true,
                name: true,
                slug: true,
                category: true,
                status: true,
                isQueueOpen: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 404 });
    }

    const managedRestaurants = [
      ...user.ownedRestaurants,
      ...user.staffProfiles
        .map((profile) => profile.restaurant)
        .filter((restaurant) => !user.ownedRestaurants.some((owned) => owned.id === restaurant.id)),
    ];
    const sessionRestaurant = managedRestaurants.find(
      (restaurant) => restaurant.id === session.restaurantId,
    );
    const currentRestaurant = sessionRestaurant || managedRestaurants[0] || null;

    return NextResponse.json({
      authenticated: true,
      user: {
        ...user,
        managedRestaurants,
        currentRestaurant,
      },
    });
  } catch (error: any) {
    console.error('Profile fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
