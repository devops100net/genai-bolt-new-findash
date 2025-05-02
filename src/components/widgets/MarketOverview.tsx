import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { fetchMarketIndices } from '../../services/marketService';
import OverviewCard from '../ui/OverviewCard';
import { motion } from 'framer-motion';

const MarketOverview: React.FC = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['marketIndices'],
    queryFn: fetchMarketIndices,
  });

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Market Overview</h2>
          <button 
            onClick={() => refetch()}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
        <p className="text-red-500 dark:text-red-400">Error loading market data. Please try again.</p>
      </div>
    );
  }

  // Mocked data for demonstration
  const indices = [
    { id: 'sp500', name: 'S&P 500', value: '4,891.15', change: '+0.57%', isPositive: true },
    { id: 'nasdaq', name: 'NASDAQ', value: '15,628.95', change: '+1.02%', isPositive: true },
    { id: 'djia', name: 'Dow Jones', value: '38,996.39', change: '-0.08%', isPositive: false },
    { id: 'r2000', name: 'Russell 2000', value: '2,008.12', change: '+0.68%', isPositive: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Market Overview</h2>
        <button 
          onClick={() => refetch()}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors duration-200"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {indices.map((index) => (
          <OverviewCard
            key={index.id}
            title={index.name}
            value={index.value}
            change={index.change}
            isPositive={index.isPositive}
            icon={index.isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default MarketOverview;