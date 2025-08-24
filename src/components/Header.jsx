import React from 'react';
import { Search, Bell } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-white ml-20 md:ml-5 border-b border-gray-200 px-6 py-4 flex  h-[88px] md:flex items-center md:justify-between">
      
      <div className="flex items-center space-x-3">
       
        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
          <span className="text-gray-600 font-medium text-sm">SW</span>
        </div>

       
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-900">Sophia Williams</span>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
          <p className="text-sm text-gray-600">Welcome back to Synergy 👋</p>
        </div>
      </div>
      
     
      <div className="flex items-center space-x-4">
        
        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Search className="w-5 h-5" />
        </button>

        
        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative">
          <Bell className="w-5 h-5" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
        </button>

       
      </div>
    </div>
  );
};

export default Header; 