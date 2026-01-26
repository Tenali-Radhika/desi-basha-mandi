import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function POST(request: NextRequest) {
  try {
    const { currentOffer, targetPrice, commodityId, quantity, marketPrice } = await request.json();

    if (!currentOffer || !targetPrice) {
      return NextResponse.json(
        { error: 'Current offer and target price are required' },
        { status: 400 }
      );
    }

    // Calculate negotiation strategy
    const priceDifference = targetPrice - currentOffer;
    const percentageDifference = (priceDifference / currentOffer) * 100;

    // Determine negotiation strategy
    let strategy: 'aggressive' | 'moderate' | 'conservative' = 'moderate';
    let suggestedPrice: number;
    let reasoning: string;

    if (Math.abs(percentageDifference) < 5) {
      // Small difference - moderate approach
      strategy = 'moderate';
      suggestedPrice = currentOffer + priceDifference * 0.6; // Move 60% of the way
      reasoning = 'Price difference is small. A moderate counter-offer is recommended.';
    } else if (percentageDifference > 10) {
      // Large gap - aggressive approach
      strategy = 'aggressive';
      suggestedPrice = currentOffer + priceDifference * 0.4; // Move 40% of the way
      reasoning = 'Large price gap detected. Consider a more aggressive counter-offer.';
    } else {
      // Medium gap - balanced approach
      strategy = 'moderate';
      suggestedPrice = currentOffer + priceDifference * 0.5; // Move 50% of the way
      reasoning = 'Moderate price difference. A balanced counter-offer is recommended.';
    }

    // Risk assessment
    const riskScore = calculateRiskScore(currentOffer, suggestedPrice, targetPrice, marketPrice);

    // Calculate potential savings/gain
    const potentialSavings = targetPrice - suggestedPrice;
    const savingsPercentage = (potentialSavings / targetPrice) * 100;

    return NextResponse.json({
      suggestedPrice: Math.round(suggestedPrice * 100) / 100,
      strategy,
      reasoning,
      riskScore,
      potentialSavings: Math.round(potentialSavings * 100) / 100,
      savingsPercentage: Math.round(savingsPercentage * 100) / 100,
      recommendation: getRecommendation(strategy, riskScore),
    });
  } catch (error: any) {
    console.error('Error generating negotiation suggestion:', error);
    return NextResponse.json(
      { error: 'Failed to generate negotiation suggestion' },
      { status: 500 }
    );
  }
}

function calculateRiskScore(
  currentOffer: number,
  suggestedPrice: number,
  targetPrice: number,
  marketPrice?: number
): number {
  // Risk score from 0-100 (lower is better)
  let risk = 50; // Base risk

  // Distance from target
  const distanceFromTarget = Math.abs(suggestedPrice - targetPrice) / targetPrice;
  risk += distanceFromTarget * 30;

  // Market price comparison
  if (marketPrice) {
    const marketDeviation = Math.abs(suggestedPrice - marketPrice) / marketPrice;
    risk += marketDeviation * 20;
  }

  // Offer progression
  const offerProgression = (suggestedPrice - currentOffer) / currentOffer;
  if (offerProgression > 0.2) {
    risk += 10; // Large jump increases risk
  }

  return Math.min(Math.max(risk, 0), 100);
}

function getRecommendation(strategy: string, riskScore: number): string {
  if (riskScore < 30) {
    return 'Low risk. This counter-offer is likely to be accepted.';
  } else if (riskScore < 60) {
    return 'Moderate risk. Consider the market conditions before proceeding.';
  } else {
    return 'High risk. This counter-offer may be rejected. Consider adjusting your strategy.';
  }
}
