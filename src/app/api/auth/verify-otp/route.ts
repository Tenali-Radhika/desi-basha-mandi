import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getRedisClient } from '@/lib/db/redis';
import { randomBytes } from 'crypto';

// Generate session token
function generateSessionToken(): string {
  return randomBytes(32).toString('hex');
}

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber, code } = await request.json();

    if (!phoneNumber || !code) {
      return NextResponse.json(
        { error: 'Phone number and OTP code are required' },
        { status: 400 }
      );
    }

    // Check Redis cache first
    const redis = await getRedisClient();
    const cachedOTP = await redis.get(`otp:${phoneNumber}`);
    
    // Find OTP in database
    const otpRecord = await prisma.oTP.findFirst({
      where: {
        phoneNumber,
        code,
        verified: false,
        expiresAt: {
          gt: new Date(),
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Verify OTP
    const isValid = otpRecord && otpRecord.code === code;
    const isValidCached = cachedOTP === code;

    if (!isValid && !isValidCached) {
      return NextResponse.json(
        { error: 'Invalid or expired OTP' },
        { status: 401 }
      );
    }

    // Mark OTP as verified
    if (otpRecord) {
      await prisma.oTP.update({
        where: { id: otpRecord.id },
        data: { verified: true },
      });
    }

    // Clear cached OTP
    await redis.del(`otp:${phoneNumber}`);

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { phoneNumber },
      include: {
        profile: true,
        preferences: true,
      },
    });

    if (!user) {
      // Create new user
      user = await prisma.user.create({
        data: {
          phoneNumber,
          isVerified: true,
          preferences: {
            create: {
              preferredLanguage: 'en',
              currency: 'INR',
            },
          },
        },
        include: {
          profile: true,
          preferences: true,
        },
      });
    } else if (!user.isVerified) {
      // Update verification status
      user = await prisma.user.update({
        where: { id: user.id },
        data: { isVerified: true },
        include: {
          profile: true,
          preferences: true,
        },
      });
    }

    // Create session
    const sessionToken = generateSessionToken();
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await prisma.session.create({
      data: {
        userId: user.id,
        token: sessionToken,
        expiresAt,
      },
    });

    // Set session in Redis
    await redis.setEx(
      `session:${sessionToken}`,
      30 * 24 * 60 * 60, // 30 days
      JSON.stringify({
        userId: user.id,
        phoneNumber: user.phoneNumber,
        isVendor: user.isVendor,
      })
    );

    return NextResponse.json({
      success: true,
      token: sessionToken,
      user: {
        id: user.id,
        phoneNumber: user.phoneNumber,
        name: user.name,
        isVerified: user.isVerified,
        isVendor: user.isVendor,
        language: user.language,
      },
    });
  } catch (error: any) {
    console.error('Error verifying OTP:', error);
    return NextResponse.json(
      { error: 'Failed to verify OTP' },
      { status: 500 }
    );
  }
}
