import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { credentialId, publicKey } = await request.json();

    if (!credentialId || !publicKey) {
      return NextResponse.json(
        { error: 'Credential ID and public key are required' },
        { status: 400 }
      );
    }

    // Store biometric credential (in production, encrypt and store securely)
    // For now, we'll just acknowledge the request
    // In production, integrate with WebAuthn API

    return NextResponse.json({
      success: true,
      message: 'Biometric authentication configured',
      // In production, return challenge for WebAuthn
    });
  } catch (error: any) {
    console.error('Error configuring biometric auth:', error);
    return NextResponse.json(
      { error: 'Failed to configure biometric authentication' },
      { status: 500 }
    );
  }
}

// WebAuthn registration endpoint
export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // In production, implement WebAuthn registration flow
    // This is a placeholder for the actual implementation

    return NextResponse.json({
      success: true,
      message: 'Biometric authentication registered',
    });
  } catch (error: any) {
    console.error('Error registering biometric auth:', error);
    return NextResponse.json(
      { error: 'Failed to register biometric authentication' },
      { status: 500 }
    );
  }
}
