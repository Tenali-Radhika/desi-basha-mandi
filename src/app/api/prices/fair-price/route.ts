import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function POST(request: NextRequest) {
  try {
    const { commodityId, quality, quantity, location } = await request.json();

    if (!commodityId) {
      return NextResponse.json(
        { error: 'Commodity ID is required' },
        { status: 400 }
      );
    }

    // Get recent market prices for the commodity
    const recentPrices = await prisma.marketPrice.findMany({
      where: {
        commodityId,
        recordedAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
        },
      },
      orderBy: {
        recordedAt: 'desc',
      },
      take: 100,
    });

    if (recentPrices.length === 0) {
      return NextResponse.json(
        { error: 'No price data available for this commodity' },
        { status: 404 }
      );
    }

    // Calculate average modal price
    const avgPrice = recentPrices.reduce((sum, p) => sum + p.modalPrice, 0) / recentPrices.length;
    const minPrice = Math.min(...recentPrices.map((p) => p.minPrice));
    const maxPrice = Math.max(...recentPrices.map((p) => p.maxPrice));

    // Quality adjustments (simplified)
    let qualityMultiplier = 1.0;
    if (quality === 'Premium' || quality === 'Grade A') {
      qualityMultiplier = 1.15;
    } else if (quality === 'Grade B') {
      qualityMultiplier = 1.05;
    } else if (quality === 'Grade C') {
      qualityMultiplier = 0.95;
    }

    // Quantity discounts (simplified)
    let quantityMultiplier = 1.0;
    if (quantity && quantity > 100) {
      quantityMultiplier = 0.95; // 5% discount for bulk
    } else if (quantity && quantity > 50) {
      quantityMultiplier = 0.98; // 2% discount
    }

    // Calculate fair price
    const basePrice = avgPrice;
    const adjustedPrice = basePrice * qualityMultiplier * quantityMultiplier;

    // Calculate confidence based on data quality
    const dataPoints = recentPrices.length;
    const confidence = Math.min(dataPoints / 50, 1.0); // Max confidence at 50+ data points

    return NextResponse.json({
      fairPrice: Math.round(adjustedPrice * 100) / 100,
      priceRange: {
        min: Math.round(minPrice * 100) / 100,
        max: Math.round(maxPrice * 100) / 100,
        average: Math.round(avgPrice * 100) / 100,
      },
      adjustments: {
        quality: qualityMultiplier,
        quantity: quantityMultiplier,
      },
      confidence,
      dataPoints,
      justification: `Based on ${dataPoints} recent market data points, adjusted for ${quality || 'standard'} quality${quantity ? ` and ${quantity} units` : ''}.`,
    });
  } catch (error: any) {
    console.error('Error calculating fair price:', error);
    return NextResponse.json(
      { error: 'Failed to calculate fair price' },
      { status: 500 }
    );
  }
}
