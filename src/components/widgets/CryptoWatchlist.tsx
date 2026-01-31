import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { TrendingUp, TrendingDown, RefreshCw, PlusCircle, Bell } from 'lucide-react';
import { fetchCryptos } from '../../services/cryptoService';
import { motion } from 'framer-motion';

const CryptoWatchlist: React.FC = () => {
  const [showAddCrypto, setShowAddCrypto] = useState(false);
  
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['cryptos'],
    queryFn: fetchCryptos,
  });

  const cryptos = data ?? [];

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
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Crypto Watchlist</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowAddCrypto(!showAddCrypto)}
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
      
      {showAddCrypto && (
        <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
          <div className="flex">
            <input 
              type="text" 
              placeholder="Add crypto (e.g., BTC)" 
              className="flex-1 p-2 border rounded-l-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700 transition-colors duration-200">
              Add
            </button>
          </div>
        </div>
      )}
      
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {cryptos.map((crypto) => (
          <motion.div 
            key={crypto.symbol}
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            className="px-6 py-4 flex items-center justify-between group"
          >
            <div className="flex-1">
              <div className="flex items-center">
                <span className="font-semibold text-gray-900 dark:text-white">{crypto.symbol}</span>
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">{crypto.name}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">${crypto.price < 1 ? crypto.price.toFixed(3) : crypto.price.toFixed(2)}</p>
                <p className={`text-sm ${crypto.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {crypto.isPositive ? '+' : ''}{crypto.change < 1 ? crypto.change.toFixed(3) : crypto.change.toFixed(2)} ({crypto.isPositive ? '+' : ''}{crypto.percentChange.toFixed(2)}%)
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

export default CryptoWatchlist;