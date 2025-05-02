import React from 'react';
import MarketOverview from '../components/widgets/MarketOverview';
import StockWatchlist from '../components/widgets/StockWatchlist';
import CryptoWatchlist from '../components/widgets/CryptoWatchlist';
import NewsWidget from '../components/widgets/NewsWidget';
import AlertsWidget from '../components/widgets/AlertsWidget';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      
      <MarketOverview />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StockWatchlist />
        <CryptoWatchlist />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <NewsWidget />
        </div>
        <div>
          <AlertsWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;