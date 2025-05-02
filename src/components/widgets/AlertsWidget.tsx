import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Bell, BellOff, Trash, Check } from 'lucide-react';
import { fetchUserAlerts } from '../../services/alertService';
import { motion, AnimatePresence } from 'framer-motion';

const AlertsWidget: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedType, setSelectedType] = useState('price');
  
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['userAlerts'],
    queryFn: fetchUserAlerts,
  });

  // Mocked data for demonstration
  const alerts = [
    { id: 1, symbol: 'AAPL', condition: 'above', value: 195.0, active: true },
    { id: 2, symbol: 'BTC', condition: 'below', value: 60000, active: true },
    { id: 3, symbol: 'TSLA', condition: 'above', value: 200.0, active: false },
  ];

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    setShowForm(false);
    // Would typically add the alert to the database here
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md"
    >
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Your Alerts</h2>
        <button 
          onClick={() => setShowForm(true)}
          className="text-white bg-blue-600 hover:bg-blue-700 rounded-md p-1.5 transition-colors duration-200 flex items-center"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      
      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 overflow-hidden"
          >
            <form onSubmit={handleAddAlert}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Alert Type</label>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => setSelectedType('price')}
                      className={`px-3 py-1 text-sm rounded-md ${
                        selectedType === 'price' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200'
                      }`}
                    >
                      Price
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedType('percent')}
                      className={`px-3 py-1 text-sm rounded-md ${
                        selectedType === 'percent' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200'
                      }`}
                    >
                      % Change
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Symbol</label>
                  <input 
                    type="text" 
                    placeholder="E.g., AAPL, BTC" 
                    className="w-full p-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Condition</label>
                    <select className="w-full p-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500">
                      <option value="above">Above</option>
                      <option value="below">Below</option>
                    </select>
                  </div>
                  
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Value</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="0.00" 
                        className="w-full p-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                      />
                      {selectedType === 'percent' && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <span className="text-gray-500">%</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 pt-2">
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Create Alert
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="px-6 py-2">
        {alerts.length === 0 ? (
          <div className="py-8 text-center">
            <Bell className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600" />
            <p className="mt-2 text-gray-500 dark:text-gray-400">No alerts created yet.</p>
            <button 
              onClick={() => setShowForm(true)}
              className="mt-3 text-blue-600 dark:text-blue-400 font-medium"
            >
              Create your first alert
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {alerts.map((alert) => (
              <motion.div 
                key={alert.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="py-3 flex items-center justify-between group"
              >
                <div className="flex items-center">
                  <button 
                    className={`p-1.5 rounded-full ${
                      alert.active 
                        ? 'text-blue-600 dark:text-blue-400' 
                        : 'text-gray-400 dark:text-gray-600'
                    }`}
                  >
                    {alert.active ? <Bell className="h-5 w-5" /> : <BellOff className="h-5 w-5" />}
                  </button>
                  <div className="ml-3">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {alert.symbol} {alert.condition === 'above' ? '>' : '<'} ${alert.value.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {alert.active ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                </div>
                
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {alert.active ? (
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
                      <BellOff className="h-4 w-4" />
                    </button>
                  ) : (
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
                      <Bell className="h-4 w-4" />
                    </button>
                  )}
                  <button className="p-1.5 text-gray-400 hover:text-red-600 dark:text-gray-500 dark:hover:text-red-400">
                    <Trash className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AlertsWidget;