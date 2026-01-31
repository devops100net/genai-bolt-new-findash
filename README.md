# FinDash - Financial Dashboard

A modern financial dashboard built with React, featuring:

- Real-time stock and cryptocurrency tracking
- Market overview with key indices
- Financial news feed
- Customizable price alerts
- Dark/light mode theme
- Responsive design

## Tech Stack

- React 18
- TypeScript
- Vite
- TanStack Query
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Getting Started

**Requirements:** Node.js 18 or 20+ (Vite 5 and dependencies need it.)

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

**Optional:** To clear the "caniuse-lite is outdated" warning, run:  
`npx update-browserslist-db@latest`

## Data sources (real, up-to-date)

- **Market indices & stocks:** [Yahoo Finance](https://finance.yahoo.com/) (via Vite dev proxy to avoid CORS). In development, requests to `/api/yahoo` are proxied to Yahoo. For production, either deploy with a server that proxies `/api/yahoo` to `https://query1.finance.yahoo.com`, or set `VITE_YAHOO_PROXY_URL` to your proxy URL.
- **Crypto:** [CoinGecko API](https://www.coingecko.com/en/api) (free, no API key). Fetched directly from the browser.

## Features

- Live market data display
- Cryptocurrency price tracking
- Financial news integration
- User-based alert system
- Dark/light mode theme
- Mobile-responsive design

## License

MIT

© 2025 devops100net
https://github.com/devops100net/genai-bolt-new-findash
