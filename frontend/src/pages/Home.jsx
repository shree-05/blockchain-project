import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, DollarSign, ArrowRight, Star, Shield, Zap } from 'lucide-react';
import AthleteCard from '../components/AthleteCard';
import { athleteAPI } from '../services/api';

const Home = () => {
  const [featuredAthletes, setFeaturedAthletes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedAthletes();
  }, []);

  const fetchFeaturedAthletes = async () => {
    try {
      const response = await athleteAPI.getAll({ limit: 6 });
      if (response.data.success) {
        setFeaturedAthletes(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching featured athletes:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'Built on blockchain technology with smart contracts ensuring transparency and security.'
    },
    {
      icon: TrendingUp,
      title: 'Real-time Trading',
      description: 'Buy, sell, and trade athlete tokens 24/7 on our decentralized platform.'
    },
    {
      icon: DollarSign,
      title: 'Revenue Sharing',
      description: 'Athletes earn revenue from token sales, creating a sustainable ecosystem.'
    },
    {
      icon: Zap,
      title: 'Instant Settlement',
      description: 'Fast and secure transactions with instant settlement on Polygon Mumbai.'
    }
  ];

  const stats = [
    { label: 'Active Athletes', value: '150+', icon: Users },
    { label: 'Total Volume', value: '$2.5M', icon: DollarSign },
    { label: 'Token Holders', value: '10K+', icon: Users },
    { label: 'Avg. Return', value: '24%', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Invest in Your Favorite
              <span className="block text-yellow-300">Athletes</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Tokenize athletes and trade their digital assets. Join the future of sports investment on the blockchain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/athletes"
                className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                Explore Athletes
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/create-token"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg font-semibold"
              >
                Create Token
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose AthleteToken?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of sports investment with our cutting-edge blockchain platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary-100 rounded-full">
                      <Icon className="h-8 w-8 text-primary-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Athletes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Athletes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover and invest in talented athletes from around the world.
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="card animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : featuredAthletes.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredAthletes.map((athlete) => (
                <AthleteCard key={athlete.id} athlete={athlete} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No athletes available at the moment.</p>
              <Link
                to="/create-token"
                className="btn btn-primary mt-4"
              >
                Be the First to Create a Token
              </Link>
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/athletes"
              className="btn btn-secondary px-8 py-3 text-lg font-semibold"
            >
              View All Athletes
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Investing?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of investors who are already trading athlete tokens on our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/athletes"
              className="btn flex items-center justify-center bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Explore Athletes
              <ArrowRight className="ml-2 h-5 w-5 inline-block" />
            </Link>
            <Link
              to="/create-token"
              className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg font-semibold"
            >
              Create Your Token
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
