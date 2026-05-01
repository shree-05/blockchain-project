import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Wallet, Menu, X, TrendingUp, Users, Home, PlusCircle, BarChart3 } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';

const Navbar = () => {
  const { account, connectWallet, disconnectWallet, isConnecting, isCorrectNetwork } = useWeb3();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const handleConnectWallet = async () => {
    if (!isCorrectNetwork && account) {
      // Switch to correct network
      const { switchToPolygonMumbai } = useWeb3();
      await switchToPolygonMumbai();
    } else {
      await connectWallet();
    }
  };

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/athletes', label: 'Athletes', icon: Users },
    { path: '/create-token', label: 'Create Token', icon: PlusCircle },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-gradient">AthleteToken</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActivePath(item.path)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Wallet Connection */}
          <div className="hidden md:flex items-center space-x-4">
            {!account ? (
              <button
                onClick={handleConnectWallet}
                disabled={isConnecting}
                className="btn btn-primary flex items-center space-x-2"
              >
                <Wallet className="h-4 w-4" />
                <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                {!isCorrectNetwork && (
                  <span className="text-xs text-warning-600 bg-warning-100 px-2 py-1 rounded">
                    Wrong Network
                  </span>
                )}
                <div className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-lg">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">
                    {`${account.slice(0, 6)}...${account.slice(-4)}`}
                  </span>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="text-gray-500 hover:text-gray-700 text-sm"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-primary-600 p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium ${
                      isActivePath(item.path)
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile Wallet Section */}
            <div className="px-2 pt-4 pb-3 border-t border-gray-200">
              {!account ? (
                <button
                  onClick={handleConnectWallet}
                  disabled={isConnecting}
                  className="btn btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Wallet className="h-4 w-4" />
                  <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
                </button>
              ) : (
                <div className="space-y-3">
                  {!isCorrectNetwork && (
                    <div className="text-xs text-warning-600 bg-warning-100 px-2 py-1 rounded text-center">
                      Wrong Network - Please switch to Polygon Mumbai
                    </div>
                  )}
                  <div className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700">
                        {`${account.slice(0, 6)}...${account.slice(-4)}`}
                      </span>
                    </div>
                    <button
                      onClick={disconnectWallet}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      Disconnect
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
