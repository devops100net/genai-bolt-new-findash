import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { TrendingUp, TrendingDown, RefreshCw, PlusCircle, Bell } from 'lucide-react';
import { fetchStocks } from '../../services/stockService';
import { motion } from 'framer-motion';

const StockWatchlist: React.FC = () => {
  const [showAddStock, setShowAddStock] = useState(false);
  
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['stocks'],
    queryFn: fetchStocks,
  });

  // Mocked data for demonstration
  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.30, change: +1.24, percentChange: +0.66, isPositive: true },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 402.56, change: +5.12, percentChange: +1.29, isPositive: true },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 143.96, change: -0.22, percentChange: -0.15, isPositive: false },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 175.35, change: +2.34, percentChange: +1.35, isPositive: true },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 193.57, change: -0.51, percentChange: -0.26, isPositive: false },
  ];

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Stocks Watchlist</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowAddStock(!showAddStock)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors duration-200"
          >
            <PlusCircle className="h-5 w-5" />
          </button>
          <button 
            onClick={() => refetch()}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors duration-200"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      {showAddStock && (
        <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
          <div className="flex">
            <input 
              type="text" 
              placeholder="Add symbol (e.g., AAPL)" 
              className="flex-1 p-2 border rounded-l-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700 transition-colors duration-200">
              Add
            </button>
          </div>
        </div>
      )}
      
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {stocks.map((stock) => (
          <motion.div 
            key={stock.symbol}
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            className="px-6 py-4 flex items-center justify-between group"
          >
            <div className="flex-1">
              <div className="flex items-center">
                <span className="font-semibold text-gray-900 dark:text-white">{stock.symbol}</span>
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">{stock.name}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">${stock.price.toFixed(2)}</p>
                <p className={`text-sm ${stock.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {stock.isPositive ? '+' : ''}{stock.change.toFixed(2)} ({stock.isPositive ? '+' : ''}{stock.percentChange.toFixed(2)}%)
                </p>
              </div>
              
              <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400 hover:text-blue-500 dark:text-gray-500 dark:hover:text-blue-400">
                <Bell className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StockWatchlist;