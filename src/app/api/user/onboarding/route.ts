import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { language, isVendor, location } = await request.json();

    // Update user preferences
    await prisma.userPreferences.upsert({
      where: { userId: user.id },
      update: {
        preferredLanguage: language || 'en',
      },
      create: {
        userId: user.id,
        preferredLanguage: language || 'en',
      },
    });

    // Update user profile
    if (location) {
      await prisma.userProfile.upsert({
        where: { userId: user.id },
        update: {
          state: location.state,
          district: location.district,
        },
        create: {
          userId: user.id,
          state: location.state,
          district: location.district,
        },
      });
    }

    // Update user
    await prisma.user.update({
      where: { id: user.id },
      data: {
        language: language || 'en',
        isVendor: isVendor || false,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Onboarding completed',
    });
  } catch (error: any) {
    console.error('Error completing onboarding:', error);
    return NextResponse.json(
      { error: 'Failed to complete onboarding' },
      { status: 500 }
    );
  }
}
