import { delay } from '../utils/helpers';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  percentChange: number;
  isPositive: boolean;
}

// This would typically fetch from a real API
export const fetchStocks = async (): Promise<Stock[]> => {
  // Simulate network delay
  await delay(1200);
  
  // Mock data for demonstration
  return [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.30, change: +1.24, percentChange: +0.66, isPositive: true },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 402.56, change: +5.12, percentChange: +1.29, isPositive: true },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 143.96, change: -0.22, percentChange: -0.15, isPositive: false },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 175.35, change: +2.34, percentChange: +1.35, isPositive: true },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 193.57, change: -0.51, percentChange: -0.26, isPositive: false },
  ];
  
  // In a real implementation, we would fetch from an API:
  // const API_KEY = 'your_api_key';
  // const symbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'];
  // const response = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbols.join(',')}&token=${API_KEY}`);
  // const data = await response.json();
  // return data.map(item => ({
  //   symbol: item.symbol,
  //   name: item.companyName,
  //   price: item.latestPrice,
  //   change: item.change,
  //   percentChange: item.changePercent,
  //   isPositive: item.change >= 0
  // }));
};