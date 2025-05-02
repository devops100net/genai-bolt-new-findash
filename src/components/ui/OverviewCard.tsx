import React from 'react';
import { motion } from 'framer-motion';

interface OverviewCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
}

const OverviewCard: React.FC<OverviewCardProps> = ({
  title,
  value,
  change,
  isPositive,
  icon,
}) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 transition-all duration-200 border border-gray-100 dark:border-gray-600 hover:shadow-md"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <div className={`p-1.5 rounded-full ${isPositive ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className={`text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {change}
        </p>
      </div>
    </motion.div>
  );
};

export default OverviewCard;