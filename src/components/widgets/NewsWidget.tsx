import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { RefreshCw, ExternalLink } from 'lucide-react';
import { fetchFinancialNews } from '../../services/newsService';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const NewsWidget: React.FC = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['financialNews'],
    queryFn: fetchFinancialNews,
  });

  const newsItems = data ?? [];

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex">
              <div className="h-24 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="flex-1 ml-4 space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Financial News</h2>
        <button 
          onClick={() => refetch()}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors duration-200"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>
      
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {newsItems.map((news) => (
          <motion.a
            key={news.id}
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            className="px-6 py-4 flex group"
          >
            <div className="h-24 w-24 flex-shrink-0 rounded-md overflow-hidden">
              <img 
                src={news.image} 
                alt={news.title} 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{news.source}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{format(news.date, 'h:mm a')}</span>
              </div>
              <h3 className="mt-1 text-base font-medium text-gray-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                {news.title}
              </h3>
              <div className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span>{format(news.date, 'MMM d, yyyy')}</span>
                <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
      
      <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700 text-center">
        <a 
          href="#" 
          className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200"
        >
          View all news
        </a>
      </div>
    </motion.div>
  );
};

export default NewsWidget;