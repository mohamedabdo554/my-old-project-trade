// src/pages/CoinDetails.tsx

import React from 'react';
import { motion } from 'framer-motion';

const CoinDetails: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] pt-20 px-4 pb-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">Coin Details</h1>
          <p className="text-gray-400">Detailed analysis coming soon...</p>
        </motion.div>
      </div>
    </div>
  );
};

export default CoinDetails;