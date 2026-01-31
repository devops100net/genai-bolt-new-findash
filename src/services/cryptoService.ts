export interface Crypto {
  symbol: string;
  name: string;
  price: number;
  change: number;
  percentChange: number;
  isPositive: boolean;
}

const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';

interface CoinGeckoCoin {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_24h: number | null;
  price_change_percentage_24h: number | null;
}

export const fetchCryptos = async (): Promise<Crypto[]> => {
  try {
    const res = await fetch(COINGECKO_URL);
    if (!res.ok) return [];
    const data: CoinGeckoCoin[] = await res.json();
    return data.slice(0, 5).map((coin) => {
      const change = coin.price_change_24h ?? 0;
      const percentChange = coin.price_change_percentage_24h ?? 0;
      const isPositive = percentChange >= 0;
      return {
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price,
        change,
        percentChange,
        isPositive,
      };
    });
  } catch {
    return [];
  }
};
