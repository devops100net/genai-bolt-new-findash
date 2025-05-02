import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  BarChart2, 
  Newspaper, 
  Bell, 
  Settings, 
  ChevronsLeft, 
  ChevronsRight 
} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  collapsed: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, text, active = false, collapsed }) => {
  return (
    <li>
      <a 
        href="#" 
        className={`flex items-center p-2 rounded-lg ${
          active 
            ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200' 
            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        } transition-colors duration-200`}
      >
        <div className="min-w-[2rem] flex justify-center">
          {icon}
        </div>
        {!collapsed && <span className="ml-3 transition-all duration-200">{text}</span>}
      </a>
    </li>
  );
};

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside 
      className={`${
        collapsed ? 'w-16' : 'w-64'
      } transition-all duration-300 ease-in-out bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700`}
    >
      <div className="h-full flex flex-col justify-between py-4">
        <div>
          <div className="px-4 mb-6 flex justify-between items-center">
            {!collapsed && (
              <span className="text-lg font-semibold text-gray-800 dark:text-white">
                Menu
              </span>
            )}
            <button 
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none"
            >
              {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
            </button>
          </div>
          
          <nav>
            <ul className="space-y-1 px-2">
              <NavItem 
                icon={<LayoutDashboard className="h-5 w-5" />} 
                text="Dashboard" 
                active={true}
                collapsed={collapsed}
              />
              <NavItem 
                icon={<TrendingUp className="h-5 w-5" />} 
                text="Stocks" 
                collapsed={collapsed}
              />
              <NavItem 
                icon={<BarChart2 className="h-5 w-5" />} 
                text="Crypto" 
                collapsed={collapsed}
              />
              <NavItem 
                icon={<Newspaper className="h-5 w-5" />} 
                text="News" 
                collapsed={collapsed}
              />
              <NavItem 
                icon={<Bell className="h-5 w-5" />} 
                text="Alerts" 
                collapsed={collapsed}
              />
            </ul>
          </nav>
        </div>
        
        <div>
          <ul className="space-y-1 px-2">
            <NavItem 
              icon={<Settings className="h-5 w-5" />} 
              text="Settings" 
              collapsed={collapsed}
            />
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;