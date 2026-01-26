import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { documents, businessDetails } = await request.json();

    if (!documents || !businessDetails) {
      return NextResponse.json(
        { error: 'Documents and business details are required' },
        { status: 400 }
      );
    }

    // Update user as vendor with pending status
    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVendor: true,
        vendorStatus: 'PENDING',
      },
    });

    // In production, store documents securely and trigger verification workflow
    // For now, we'll just mark as pending

    return NextResponse.json({
      success: true,
      message: 'Vendor verification request submitted',
      status: 'PENDING',
    });
  } catch (error: any) {
    console.error('Error submitting vendor verification:', error);
    return NextResponse.json(
      { error: 'Failed to submit vendor verification' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const vendorUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        isVendor: true,
        vendorStatus: true,
      },
    });

    return NextResponse.json({
      isVendor: vendorUser?.isVendor || false,
      status: vendorUser?.vendorStatus || null,
    });
  } catch (error: any) {
    console.error('Error fetching vendor status:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vendor status' },
      { status: 500 }
    );
  }
}
