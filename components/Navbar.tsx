import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Upload, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center flex-shrink-0">
              <ShieldCheck className="h-8 w-8 text-accent mr-2" />
              <span className="font-bold text-xl tracking-tight">SecureTax</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/client/upload"
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/client/upload') 
                  ? 'bg-secondary text-white' 
                  : 'text-gray-300 hover:bg-secondary hover:text-white'
              }`}
            >
              <Upload className="h-4 w-4 mr-2" />
              Client Portal
            </Link>
            <Link
              to="/accountant/dashboard"
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/accountant/dashboard') 
                  ? 'bg-secondary text-white' 
                  : 'text-gray-300 hover:bg-secondary hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Accountant Dashboard
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};