// src/components/TrendingCoins.tsx

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import type { TrendingCoin } from '../types';
import { getTrendingCoins } from '../services/coinGecko';

const TrendingCoins: React.FC = () => {
  const [trending, setTrending] = useState<TrendingCoin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await getTrendingCoins();
        setTrending(data.slice(0, 6)); // Top 6
      } catch (error) {
        console.error('Error fetching trending coins:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  if (loading) {
    return (
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-white/10 rounded mb-4"></div>
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-12 bg-white/10 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6"
    >
      <div className="flex items-center space-x-2 mb-4">
        <TrendingUp className="h-5 w-5 text-cyan-400" />
        <h3 className="text-lg font-semibold text-white">Trending Coins</h3>
      </div>

      <div className="space-y-3">
        {trending.map((coin, index) => (
          <div key={coin.item.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400">#{index + 1}</span>
              <img
                src={coin.item.small}
                alt={coin.item.name}
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-white">{coin.item.name}</p>
                <p className="text-xs text-gray-400 uppercase">{coin.item.symbol}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-400">+{coin.item.score.toFixed(1)}%</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default TrendingCoins;