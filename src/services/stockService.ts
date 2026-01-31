export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  percentChange: number;
  isPositive: boolean;
}

const STOCK_SYMBOLS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'];

interface YahooChartMeta {
  regularMarketPrice?: number;
  previousClose?: number;
  shortName?: string;
  symbol?: string;
}

async function fetchYahooQuote(symbol: string): Promise<YahooChartMeta | null> {
  const base = import.meta.env.VITE_YAHOO_PROXY_URL ?? '/api/yahoo';
  const url = `${base}/v8/finance/chart/${symbol}?interval=1d&range=5d`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    const result = json?.chart?.result?.[0];
    return result?.meta ?? null;
  } catch {
    return null;
  }
}

export const fetchStocks = async (): Promise<Stock[]> => {
  const results = await Promise.all(
    STOCK_SYMBOLS.map(async (symbol) => {
      const meta = await fetchYahooQuote(symbol);
      const name = meta?.shortName ?? symbol;
      if (meta?.regularMarketPrice == null) {
        return { symbol, name, price: 0, change: 0, percentChange: 0, isPositive: true };
      }
      const price = meta.regularMarketPrice;
      const prev = meta.previousClose ?? price;
      const change = price - prev;
      const percentChange = prev ? (change / prev) * 100 : 0;
      const isPositive = percentChange >= 0;
      return {
        symbol,
        name,
        price: Math.round(price * 100) / 100,
        change: Math.round(change * 100) / 100,
        percentChange: Math.round(percentChange * 100) / 100,
        isPositive,
      };
    })
  );
  return results.filter((s) => s.price > 0);
};
