import { delay } from '../utils/helpers';

export interface NewsItem {
  id: number;
  title: string;
  source: string;
  date: Date;
  url: string;
  image: string;
}

// Helper: date N hours ago from now
const hoursAgo = (hours: number): Date => {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d;
};

// This would typically fetch from a real API
export const fetchFinancialNews = async (): Promise<NewsItem[]> => {
  // Simulate network delay
  await delay(1700);

  // Mock data with dates relative to "now" so the dashboard always looks current
  return [
    {
      id: 1,
      title: 'Fed Signals Possible Rate Cut in September Amid Cooling Inflation',
      source: 'Bloomberg',
      date: hoursAgo(2),
      url: '#',
      image: 'https://images.pexels.com/photos/6801647/pexels-photo-6801647.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      id: 2,
      title: 'Apple Beats Earnings Expectations, iPhone Sales Surge in China',
      source: 'CNBC',
      date: hoursAgo(4),
      url: '#',
      image: 'https://images.pexels.com/photos/270657/pexels-photo-270657.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      id: 3,
      title: 'Bitcoin Extends Rally Above $40,000 as Crypto Market Confidence Returns',
      source: 'CoinDesk',
      date: hoursAgo(6),
      url: '#',
      image: 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      id: 4,
      title: 'Oil Prices Rise on Signs of Tightening Global Supply',
      source: 'Reuters',
      date: hoursAgo(8),
      url: '#',
      image: 'https://images.pexels.com/photos/247763/pexels-photo-247763.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  ];
  
  // In a real implementation, we would fetch from an API:
  // const API_KEY = 'your_api_key';
  // const response = await fetch(`https://newsapi.org/v2/top-headlines?category=business&language=en&apiKey=${API_KEY}`);
  // const data = await response.json();
  // return data.articles.map((article, index) => ({
  //   id: index + 1,
  //   title: article.title,
  //   source: article.source.name,
  //   date: new Date(article.publishedAt),
  //   url: article.url,
  //   image: article.urlToImage || 'https://via.placeholder.com/150'
  // }));
};