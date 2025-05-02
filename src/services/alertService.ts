import { delay } from '../utils/helpers';

export interface Alert {
  id: number;
  symbol: string;
  condition: 'above' | 'below';
  value: number;
  active: boolean;
}

// This would typically fetch from a real API with user authentication
export const fetchUserAlerts = async (): Promise<Alert[]> => {
  // Simulate network delay
  await delay(1000);
  
  // Mock data for demonstration
  return [
    { id: 1, symbol: 'AAPL', condition: 'above', value: 195.0, active: true },
    { id: 2, symbol: 'BTC', condition: 'below', value: 60000, active: true },
    { id: 3, symbol: 'TSLA', condition: 'above', value: 200.0, active: false },
  ];
  
  // In a real implementation with authentication:
  // const user = getCurrentUser(); // Get authenticated user
  // const response = await fetch(`https://api.example.com/users/${user.id}/alerts`);
  // return response.json();
};

export const createAlert = async (alert: Omit<Alert, 'id'>): Promise<Alert> => {
  // Simulate network delay
  await delay(800);
  
  // Mock response
  return {
    id: Math.floor(Math.random() * 1000) + 4,
    ...alert
  };
  
  // In a real implementation:
  // const user = getCurrentUser();
  // const response = await fetch(`https://api.example.com/users/${user.id}/alerts`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify(alert),
  // });
  // return response.json();
};

export const updateAlert = async (id: number, changes: Partial<Alert>): Promise<Alert> => {
  // Simulate network delay
  await delay(800);
  
  // Mock data
  const mockAlerts = [
    { id: 1, symbol: 'AAPL', condition: 'above', value: 195.0, active: true },
    { id: 2, symbol: 'BTC', condition: 'below', value: 60000, active: true },
    { id: 3, symbol: 'TSLA', condition: 'above', value: 200.0, active: false },
  ];
  
  const alert = mockAlerts.find(a => a.id === id);
  if (!alert) {
    throw new Error('Alert not found');
  }
  
  // Return mocked updated alert
  return {
    ...alert,
    ...changes
  };
  
  // In a real implementation:
  // const response = await fetch(`https://api.example.com/alerts/${id}`, {
  //   method: 'PATCH',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify(changes),
  // });
  // return response.json();
};

export const deleteAlert = async (id: number): Promise<void> => {
  // Simulate network delay
  await delay(800);
  
  // In a real implementation:
  // await fetch(`https://api.example.com/alerts/${id}`, {
  //   method: 'DELETE',
  // });
};