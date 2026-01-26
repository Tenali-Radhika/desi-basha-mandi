import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getRedisClient } from '@/lib/db/redis';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const commodityId = searchParams.get('commodityId');
    const state = searchParams.get('state');
    const district = searchParams.get('district');

    // Check cache first
    const cacheKey = `prices:${commodityId || 'all'}:${state || 'all'}:${district || 'all'}`;
    const redis = await getRedisClient();
    const cached = await redis.get(cacheKey);

    if (cached) {
      return NextResponse.json(JSON.parse(cached));
    }

    // Build query
    const where: any = {};
    if (commodityId) {
      where.commodityId = commodityId;
    }
    if (state) {
      where.state = state;
    }
    if (district) {
      where.district = district;
    }

    // Get latest prices
    const prices = await prisma.marketPrice.findMany({
      where,
      include: {
        commodity: true,
      },
      orderBy: {
        recordedAt: 'desc',
      },
      take: 100,
    });

    // Group by commodity and calculate averages
    const groupedPrices = prices.reduce((acc: any, price) => {
      const key = price.commodityId;
      if (!acc[key]) {
        acc[key] = {
          commodity: price.commodity,
          prices: [],
          minPrice: Infinity,
          maxPrice: -Infinity,
          totalPrice: 0,
          count: 0,
        };
      }

      acc[key].prices.push(price);
      acc[key].minPrice = Math.min(acc[key].minPrice, price.minPrice);
      acc[key].maxPrice = Math.max(acc[key].maxPrice, price.maxPrice);
      acc[key].totalPrice += price.modalPrice;
      acc[key].count += 1;
    }, {});

    // Calculate modal prices
    const result = Object.values(groupedPrices).map((group: any) => ({
      commodity: group.commodity,
      minPrice: group.minPrice,
      maxPrice: group.maxPrice,
      modalPrice: group.count > 0 ? group.totalPrice / group.count : 0,
      latestPrice: group.prices[0],
      priceHistory: group.prices.slice(0, 30), // Last 30 records
    }));

    // Cache for 5 minutes
    await redis.setEx(cacheKey, 300, JSON.stringify(result));

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error fetching market prices:', error);
    return NextResponse.json(
      { error: 'Failed to fetch market prices' },
      { status: 500 }
    );
  }
}
