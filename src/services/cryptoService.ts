import { delay } from '../utils/helpers';

export interface Crypto {
  symbol: string;
  name: string;
  price: number;
  change: number;
  percentChange: number;
  isPositive: boolean;
}

// This would typically fetch from a real API
export const fetchCryptos = async (): Promise<Crypto[]> => {
  // Simulate network delay
  await delay(1500);
  
  // Mock data for demonstration
  return [
    { symbol: 'BTC', name: 'Bitcoin', price: 61245.78, change: +1243.56, percentChange: +2.07, isPositive: true },
    { symbol: 'ETH', name: 'Ethereum', price: 3291.45, change: +54.23, percentChange: +1.68, isPositive: true },
    { symbol: 'SOL', name: 'Solana', price: 103.12, change: -2.34, percentChange: -2.22, isPositive: false },
    { symbol: 'ADA', name: 'Cardano', price: 0.59, change: +0.02, percentChange: +3.51, isPositive: true },
    { symbol: 'DOT', name: 'Polkadot', price: 7.23, change: -0.12, percentChange: -1.63, isPositive: false },
  ];
  
  // In a real implementation, we would fetch from an API:
  // const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');
  // const data = await response.json();
  // return data.map(coin => ({
  //   symbol: coin.symbol.toUpperCase(),
  //   name: coin.name,
  //   price: coin.current_price,
  //   change: coin.price_change_24h,
  //   percentChange: coin.price_change_percentage_24h,
  //   isPositive: coin.price_change_24h >= 0
  // }));
};