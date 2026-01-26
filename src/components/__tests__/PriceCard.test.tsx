import { render, screen } from '@testing-library/react';
import { PriceCard } from '../price/PriceCard';

describe('PriceCard', () => {
  const mockPriceData = {
    commodity: 'Wheat',
    minPrice: 2000,
    maxPrice: 2500,
    modalPrice: 2250,
    unit: 'quintal',
  };

  it('renders commodity name', () => {
    render(<PriceCard {...mockPriceData} />);
    expect(screen.getByText('Wheat')).toBeInTheDocument();
  });

  it('displays formatted prices', () => {
    render(<PriceCard {...mockPriceData} />);
    expect(screen.getByText(/₹2,250/)).toBeInTheDocument();
  });

  it('shows location when provided', () => {
    render(<PriceCard {...mockPriceData} location="Delhi Mandi" />);
    expect(screen.getByText(/Delhi Mandi/)).toBeInTheDocument();
  });

  it('displays trend indicator when provided', () => {
    render(<PriceCard {...mockPriceData} trend="up" />);
    expect(screen.getByText('up')).toBeInTheDocument();
  });
});
