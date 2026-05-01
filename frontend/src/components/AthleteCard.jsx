import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ExternalLink, CheckCircle, Star } from 'lucide-react';
import { formatAddress } from '../services/contract';

const AthleteCard = ({ athlete, onBuyTokens }) => {
  const handleBuyClick = () => {
    if (onBuyTokens) {
      onBuyTokens(athlete);
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            {athlete.imageUrl ? (
              <img
                src={athlete.imageUrl}
                alt={athlete.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-gray-400" />
              </div>
            )}
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-semibold text-gray-900">{athlete.name}</h3>
                {athlete.isVerified && (
                  <CheckCircle className="h-5 w-5 text-success-500" />
                )}
              </div>
              <p className="text-sm text-gray-600">{athlete.sport}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-warning-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">4.8</span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{athlete.bio}</p>

        {/* Token Info */}
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Token Symbol</span>
            <span className="text-sm font-bold text-primary-600">{athlete.tokenSymbol}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Token Price</span>
            <span className="text-sm font-bold text-gray-900">{athlete.tokenPrice || '0.01'} ETH</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Total Revenue</span>
            <span className="text-sm font-bold text-success-600">{athlete.totalRevenue || '0'} ETH</span>
          </div>
        </div>

        {/* Contract Address */}
        {athlete.tokenContractAddress && (
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Contract Address</span>
              <a
                href={`https://mumbai.polygonscan.com/address/${athlete.tokenContractAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary-600 hover:text-primary-700 flex items-center space-x-1"
              >
                <span>{formatAddress(athlete.tokenContractAddress)}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto space-y-2">
          <Link
            to={`/athlete/${athlete.id}`}
            className="btn btn-secondary w-full"
          >
            View Details
          </Link>
          
          {onBuyTokens && athlete.tokenContractAddress && (
            <button
              onClick={handleBuyClick}
              className="btn btn-primary w-full"
            >
              Buy Tokens
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AthleteCard;
