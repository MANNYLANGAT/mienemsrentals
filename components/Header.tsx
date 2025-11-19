
import React from 'react';
// FIX: Imported BuildingIcon to be used in the header.
import { HomeIcon, UsersIcon, BuildingIcon } from './icons';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { name: 'Dashboard', view: 'dashboard', icon: <HomeIcon className="w-5 h-5 mr-2" /> },
    { name: 'Tenants', view: 'tenants', icon: <UsersIcon className="w-5 h-5 mr-2" /> },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <BuildingIcon className="w-8 h-8 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-800 ml-3">Rental Management</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setCurrentView(item.view)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                  currentView === item.view
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
       {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setCurrentView(item.view)}
                className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-sm font-medium transition-colors duration-150 ${
                  currentView === item.view
                    ? 'text-indigo-600'
                    : 'text-gray-500'
                }`}
              >
                {item.icon}
                <span className="text-xs">{item.name}</span>
              </button>
            ))}
      </nav>
    </header>
  );
};

export default Header;