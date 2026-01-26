'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';

export default function NegotiatePage() {
  const [currentOffer, setCurrentOffer] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [commodityId, setCommodityId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [suggestion, setSuggestion] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetSuggestion = async () => {
    if (!currentOffer || !targetPrice) {
      alert('Please enter current offer and target price');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/negotiation/suggest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentOffer: parseFloat(currentOffer),
          targetPrice: parseFloat(targetPrice),
          commodityId: commodityId || undefined,
          quantity: quantity ? parseFloat(quantity) : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get suggestion');
      }

      setSuggestion(data);
    } catch (error: any) {
      alert(error.message || 'Failed to get negotiation suggestion');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container className="py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">
            AI Negotiation Assistant
          </h1>
          <p className="text-foreground/70">
            Get smart suggestions for your negotiations
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg border border-primary-200 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Current Offer (₹)
            </label>
            <input
              type="number"
              value={currentOffer}
              onChange={(e) => setCurrentOffer(e.target.value)}
              placeholder="Enter current offer"
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Target Price (₹)
            </label>
            <input
              type="number"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              placeholder="Enter your target price"
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Quantity (optional)
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <Button
            onClick={handleGetSuggestion}
            isLoading={isLoading}
            className="w-full"
          >
            Get Negotiation Suggestion
          </Button>

          {suggestion && (
            <div className="mt-6 p-6 bg-primary-50 rounded-lg space-y-4">
              <h3 className="text-xl font-semibold">Suggestion</h3>
              <div className="space-y-2">
                <div>
                  <span className="font-medium">Suggested Price:</span>{' '}
                  ₹{suggestion.suggestedPrice}
                </div>
                <div>
                  <span className="font-medium">Strategy:</span>{' '}
                  {suggestion.strategy}
                </div>
                <div>
                  <span className="font-medium">Risk Score:</span>{' '}
                  {suggestion.riskScore}/100
                </div>
                <div>
                  <span className="font-medium">Potential Savings:</span>{' '}
                  ₹{suggestion.potentialSavings} ({suggestion.savingsPercentage}%)
                </div>
                <div className="mt-4 p-4 bg-white rounded border">
                  <div className="font-medium mb-2">Reasoning:</div>
                  <div className="text-sm text-foreground/70">
                    {suggestion.reasoning}
                  </div>
                </div>
                <div className="mt-4 p-4 bg-white rounded border">
                  <div className="font-medium mb-2">Recommendation:</div>
                  <div className="text-sm text-foreground/70">
                    {suggestion.recommendation}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
