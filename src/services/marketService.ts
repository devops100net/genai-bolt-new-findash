import { delay } from '../utils/helpers';

export interface MarketIndex {
  id: string;
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
}

// This would typically fetch from a real API
export const fetchMarketIndices = async (): Promise<MarketIndex[]> => {
  // Simulate network delay
  await delay(1000);
  
  // Mock data for demonstration
  return [
    { id: 'sp500', name: 'S&P 500', value: '4,891.15', change: '+0.57%', isPositive: true },
    { id: 'nasdaq', name: 'NASDAQ', value: '15,628.95', change: '+1.02%', isPositive: true },
    { id: 'djia', name: 'Dow Jones', value: '38,996.39', change: '-0.08%', isPositive: false },
    { id: 'r2000', name: 'Russell 2000', value: '2,008.12', change: '+0.68%', isPositive: true },
  ];
  
  // In a real implementation, we would fetch from an API:
  // const response = await fetch('https://api.example.com/market-indices');
  // return response.json();
};