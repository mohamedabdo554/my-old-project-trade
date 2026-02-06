// src/pages/Dashboard.tsx

import React from 'react';
import { motion } from 'framer-motion';
import TrendingCoins from '../components/TrendingCoins';
import LiveNewsFeed from '../components/LiveNewsFeed';
import MarketCapOverview from '../components/MarketCapOverview';
import TopGainers from '../components/TopGainers';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] pt-20 px-4 pb-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">The Pulse</h1>
          <p className="text-gray-400">Real-time crypto market intelligence</p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Trending Coins - spans 2 columns on large screens */}
          <div className="lg:col-span-2">
            <TrendingCoins />
          </div>

          {/* Market Cap Overview */}
          <div>
            <MarketCapOverview />
          </div>

          {/* Live News Feed - spans 2 columns on large screens */}
          <div className="lg:col-span-2">
            <LiveNewsFeed />
          </div>

          {/* Top Gainers */}
          <div>
            <TopGainers />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;