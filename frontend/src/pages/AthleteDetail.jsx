import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { athleteAPI } from '../services/api';

const AthleteDetail = () => {
  const { id } = useParams();
  const [athlete, setAthlete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAthleteDetails();
  }, [id]);

  const fetchAthleteDetails = async () => {
    try {
      setLoading(true);
      const response = await athleteAPI.getById(id);
      setAthlete(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching athlete details:', err);
      setError('Failed to load athlete details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading athlete details...</p>
        </div>
      </div>
    );
  }

  if (error || !athlete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600 mb-4">{error || 'Athlete not found'}</p>
          <Link to="/athletes" className="text-blue-600 hover:text-blue-800 underline">
            Back to Athletes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link to="/athletes" className="flex items-center text-gray-600 hover:text-gray-900">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Athletes
            </Link>
            <div className="flex items-center gap-2">
              {athlete.isVerified && (
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  ✓ Verified
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Athlete Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Profile Image */}
              <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                {athlete.imageUrl ? (
                  <img
                    src={athlete.imageUrl}
                    alt={athlete.name}
                    className="w-full h-96 object-cover"
                  />
                ) : (
                  <div className="w-full h-96 bg-gray-300 flex items-center justify-center">
                    <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{athlete.name}</h1>
                <p className="text-gray-600 mb-4">{athlete.sport}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Token Symbol</span>
                    <span className="font-medium">{athlete.tokenSymbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Token Price</span>
                    <span className="font-medium">{athlete.tokenPrice} ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Revenue</span>
                    <span className="font-medium">{athlete.totalRevenue || '0'} ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Wallet</span>
                    <span className="font-mono text-xs">{athlete.walletAddress.slice(0, 6)}...{athlete.walletAddress.slice(-4)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Buy Tokens
                  </button>
                  <button className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                    View Portfolio
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600 leading-relaxed">
                {athlete.bio || 'No biography available for this athlete.'}
              </p>
            </div>

            {/* Token Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Token Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                    <span className="font-medium">Current Price</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{athlete.tokenPrice} ETH</p>
                  <p className="text-sm text-gray-500">per token</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <span className="font-medium">Total Revenue</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{athlete.totalRevenue || '0'} ETH</p>
                  <p className="text-sm text-gray-500">generated</p>
                </div>
              </div>
            </div>

            {/* Contract Information */}
            {athlete.tokenContractAddress && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Smart Contract</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Contract Address</p>
                      <p className="font-mono text-sm">{athlete.tokenContractAddress}</p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm">
                      View on PolygonScan
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Performance Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Performance</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">24h</div>
                  <p className="text-sm text-gray-500">Last Active</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">+12%</div>
                  <p className="text-sm text-gray-500">Price Change</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">1.2K</div>
                  <p className="text-sm text-gray-500">Token Holders</p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium">Token Purchase</p>
                      <p className="text-sm text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">+100 tokens</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium">Revenue Distributed</p>
                      <p className="text-sm text-gray-500">5 hours ago</p>
                    </div>
                  </div>
                  <span className="text-blue-600 font-medium">0.5 ETH</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium">Profile Updated</p>
                      <p className="text-sm text-gray-500">1 day ago</p>
                    </div>
                  </div>
                  <span className="text-purple-600 font-medium">Updated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthleteDetail;
