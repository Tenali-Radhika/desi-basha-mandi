import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getRedisClient } from '@/lib/db/redis';

// Generate 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber } = await request.json();

    if (!phoneNumber || !/^\+91\d{10}$/.test(phoneNumber)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Store OTP in database
    await prisma.oTP.create({
      data: {
        phoneNumber,
        code: otp,
        expiresAt,
        verified: false,
      },
    });

    // Cache OTP in Redis for faster verification (optional)
    const redis = await getRedisClient();
    await redis.setEx(`otp:${phoneNumber}`, 600, otp); // 10 minutes TTL

    // In production, send OTP via SMS service (Twilio, AWS SNS, etc.)
    // For now, we'll log it (remove in production)
    console.log(`OTP for ${phoneNumber}: ${otp}`);

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully',
      // Remove expiresAt in production
      expiresAt: expiresAt.toISOString(),
    });
  } catch (error: any) {
    console.error('Error sending OTP:', error);
    return NextResponse.json(
      { error: 'Failed to send OTP' },
      { status: 500 }
    );
  }
}
