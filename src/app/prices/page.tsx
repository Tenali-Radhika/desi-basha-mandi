'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/layout/Container';
import { PriceCard } from '@/components/price/PriceCard';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

interface MarketPrice {
  commodity: {
    id: string;
    name: string;
    nameHindi?: string;
    nameBengali?: string;
    nameTamil?: string;
  };
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  latestPrice: {
    mandi?: string;
    state: string;
    district?: string;
    quality?: string;
  };
}

export default function PricesPage() {
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    state: '',
    district: '',
  });

  useEffect(() => {
    loadPrices();
  }, [filters]);

  const loadPrices = async () => {
    setIsLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      if (filters.state) params.append('state', filters.state);
      if (filters.district) params.append('district', filters.district);

      const response = await fetch(`/api/prices/market?${params.toString()}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load prices');
      }

      setPrices(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load prices');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Container className="py-12">
        <div className="flex justify-center items-center min-h-[400px]">
          <LoadingSpinner />
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary-600 mb-4">
          Market Prices
        </h1>
        <p className="text-foreground/70 mb-6">
          Real-time prices from mandis across India
        </p>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Filter by state"
            value={filters.state}
            onChange={(e) => setFilters({ ...filters, state: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Filter by district"
            value={filters.district}
            onChange={(e) => setFilters({ ...filters, district: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <Button onClick={loadPrices}>Apply Filters</Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          {error}
        </div>
      )}

      {prices.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-foreground/70">No price data available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prices.map((price, index) => (
            <PriceCard
              key={price.commodity.id || index}
              commodity={price.commodity.name}
              commodityLocal={{
                hindi: price.commodity.nameHindi,
                bengali: price.commodity.nameBengali,
                tamil: price.commodity.nameTamil,
              }}
              minPrice={price.minPrice}
              maxPrice={price.maxPrice}
              modalPrice={price.modalPrice}
              unit="quintal"
              location={price.latestPrice.mandi || price.latestPrice.state}
              quality={price.latestPrice.quality || 'Standard'}
              trend="stable"
            />
          ))}
        </div>
      )}
    </Container>
  );
}
