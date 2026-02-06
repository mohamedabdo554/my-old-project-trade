// src/components/TopGainers.tsx

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUp } from 'lucide-react';
import type { Coin } from '../types';
import { getCoins } from '../services/coinGecko';

const TopGainers: React.FC = () => {
  const [gainers, setGainers] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGainers = async () => {
      try {
        const data = await getCoins(1, 100);
        const sorted = data
          .filter(coin => coin.price_change_percentage_24h > 0)
          .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
          .slice(0, 6);
        setGainers(sorted);
      } catch (error) {
        console.error('Error fetching top gainers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGainers();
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
        <h3 className="text-lg font-semibold text-white">Top Gainers (24h)</h3>
      </div>

      <div className="space-y-3">
        {gainers.map((coin, index) => (
          <div key={coin.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400">#{index + 1}</span>
              <img
                src={coin.image}
                alt={coin.name}
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-white">{coin.name}</p>
                <p className="text-xs text-gray-400 uppercase">{coin.symbol}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-white">${coin.current_price.toFixed(2)}</p>
              <p className="text-xs text-green-400 flex items-center">
                <ArrowUp className="h-3 w-3 mr-1" />
                +{coin.price_change_percentage_24h.toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default TopGainers;