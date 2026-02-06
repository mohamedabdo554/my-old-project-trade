// src/components/MarketCapOverview.tsx

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { DollarSign } from 'lucide-react';
import type { GlobalData } from '../types';
import { getGlobalData } from '../services/coinGecko';

const COLORS = ['#00f2ff', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'];

const MarketCapOverview: React.FC = () => {
  const [globalData, setGlobalData] = useState<GlobalData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGlobalData = async () => {
      try {
        const data = await getGlobalData();
        setGlobalData(data);
      } catch (error) {
        console.error('Error fetching global data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGlobalData();
  }, []);

  if (loading || !globalData) {
    return (
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-white/10 rounded mb-4"></div>
          <div className="h-32 bg-white/10 rounded"></div>
        </div>
      </div>
    );
  }

  const marketCapData = Object.entries(globalData.market_cap_percentage)
    .slice(0, 5)
    .map(([key, value]) => ({
      name: key.toUpperCase(),
      value: Math.round(value),
    }));

  const totalMarketCap = Object.values(globalData.total_market_cap)[0];
  const totalVolume = Object.values(globalData.total_volume)[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6"
    >
      <div className="flex items-center space-x-2 mb-4">
        <DollarSign className="h-5 w-5 text-cyan-400" />
        <h3 className="text-lg font-semibold text-white">Market Overview</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-400">Total Market Cap</p>
          <p className="text-lg font-semibold text-white">
            ${(totalMarketCap / 1e12).toFixed(2)}T
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">24h Volume</p>
          <p className="text-lg font-semibold text-white">
            ${(totalVolume / 1e9).toFixed(2)}B
          </p>
        </div>
      </div>

      <div className="h-32 min-h-[128px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={marketCapData}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={50}
              paddingAngle={5}
              dataKey="value"
            >
              {marketCapData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {marketCapData.map((item, index) => (
          <div key={item.name} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-xs text-gray-300">
              {item.name} {item.value}%
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default MarketCapOverview;