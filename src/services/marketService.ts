export interface MarketIndex {
  id: string;
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
}

// Yahoo Finance tickers for indices (^ is encoded as %5E in URL)
const INDICES = [
  { id: 'sp500', name: 'S&P 500', ticker: '%5EGSPC' },
  { id: 'nasdaq', name: 'NASDAQ', ticker: '%5EIXIC' },
  { id: 'djia', name: 'Dow Jones', ticker: '%5EDJI' },
  { id: 'r2000', name: 'Russell 2000', ticker: '%5ERUT' },
];

interface YahooChartMeta {
  regularMarketPrice?: number;
  previousClose?: number;
  shortName?: string;
  symbol?: string;
}

async function fetchYahooQuote(ticker: string): Promise<YahooChartMeta | null> {
  const base = import.meta.env.VITE_YAHOO_PROXY_URL ?? '/api/yahoo';
  const url = `${base}/v8/finance/chart/${ticker}?interval=1d&range=5d`;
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

export const fetchMarketIndices = async (): Promise<MarketIndex[]> => {
  const results = await Promise.all(
    INDICES.map(async ({ id, name, ticker }) => {
      const meta = await fetchYahooQuote(ticker);
      if (meta?.regularMarketPrice == null) {
        return { id, name, value: '—', change: '—', isPositive: true };
      }
      const price = meta.regularMarketPrice;
      const prev = meta.previousClose ?? price;
      const changePct = prev ? ((price - prev) / prev) * 100 : 0;
      const isPositive = changePct >= 0;
      const valueStr = price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const changeStr = (isPositive ? '+' : '') + changePct.toFixed(2) + '%';
      return { id, name, value: valueStr, change: changeStr, isPositive };
    })
  );
  return results;
};
