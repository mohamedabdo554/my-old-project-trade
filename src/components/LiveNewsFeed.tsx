// src/components/LiveNewsFeed.tsx

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Newspaper, ExternalLink } from 'lucide-react';
import type { NewsItem } from '../types';

// Mock news data for demo purposes
const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Bitcoin Surges Past $45,000 as Institutional Adoption Grows',
    url: 'https://bitcoin.org',
    source: { title: 'CryptoNews', region: 'en', domain: 'cryptonews.com' },
    published_at: new Date().toISOString(),
    slug: 'bitcoin-surges-past-45000',
    currencies: [{ code: 'BTC', title: 'Bitcoin', slug: 'bitcoin', url: '' }],
    votes: { positive: 125, negative: 5, important: 42, liked: 89, disliked: 3, lol: 2, toxic: 0, saved: 67, comments: 45 },
    kind: 'news' as const,
    domain: 'bitcoin.org',
    tags: ['bitcoin', 'btc', 'institutional', 'adoption'],
  },
  {
    id: '2',
    title: 'Ethereum 2.0 Upgrade Shows Promising Results in Network Performance',
    url: 'https://ethereum.org',
    source: { title: 'Cointelegraph', region: 'en', domain: 'cointelegraph.com' },
    published_at: new Date(Date.now() - 3600000).toISOString(),
    slug: 'ethereum-20-upgrade-results',
    currencies: [{ code: 'ETH', title: 'Ethereum', slug: 'ethereum', url: '' }],
    votes: { positive: 98, negative: 8, important: 36, liked: 72, disliked: 4, lol: 1, toxic: 0, saved: 54, comments: 32 },
    kind: 'news' as const,
    domain: 'ethereum.org',
    tags: ['ethereum', 'eth', 'upgrade', 'performance'],
  },
  {
    id: '3',
    title: 'DeFi Protocol Launches Innovative Yield Farming Strategy',
    url: 'https://defi.com',
    source: { title: 'DeFi Pulse', region: 'en', domain: 'defipulse.com' },
    published_at: new Date(Date.now() - 7200000).toISOString(),
    slug: 'defi-protocol-yield-farming',
    currencies: [
      { code: 'UNI', title: 'Uniswap', slug: 'uniswap', url: '' },
      { code: 'AAVE', title: 'Aave', slug: 'aave', url: '' },
    ],
    votes: { positive: 87, negative: 12, important: 28, liked: 65, disliked: 7, lol: 3, toxic: 1, saved: 41, comments: 24 },
    kind: 'news' as const,
    domain: 'defi.com',
    tags: ['defi', 'yield-farming', 'uniswap', 'aave'],
  },
  {
    id: '4',
    title: 'Solana Network Processes Record Number of Transactions',
    url: 'https://solana.com',
    source: { title: 'The Block', region: 'en', domain: 'theblock.co' },
    published_at: new Date(Date.now() - 10800000).toISOString(),
    slug: 'solana-record-transactions',
    currencies: [{ code: 'SOL', title: 'Solana', slug: 'solana', url: '' }],
    votes: { positive: 112, negative: 6, important: 39, liked: 84, disliked: 2, lol: 1, toxic: 0, saved: 58, comments: 37 },
    kind: 'news' as const,
    domain: 'solana.com',
    tags: ['solana', 'sol', 'transactions', 'performance'],
  },
  {
    id: '5',
    title: 'NFT Marketplace Reports Significant Growth in Trading Volume',
    url: 'https://nft.com',
    source: { title: 'NFT News', region: 'en', domain: 'nftnews.com' },
    published_at: new Date(Date.now() - 14400000).toISOString(),
    slug: 'nft-marketplace-growth',
    currencies: [
      { code: 'ETH', title: 'Ethereum', slug: 'ethereum', url: '' },
      { code: 'MATIC', title: 'Polygon', slug: 'polygon', url: '' },
    ],
    votes: { positive: 76, negative: 15, important: 22, liked: 58, disliked: 9, lol: 4, toxic: 2, saved: 35, comments: 28 },
    kind: 'news' as const,
    domain: 'nft.com',
    tags: ['nft', 'marketplace', 'trading-volume', 'ethereum', 'polygon'],
  },
  {
    id: '6',
    title: 'Central Bank Announces Digital Currency Pilot Program',
    url: 'https://cbdc.com',
    source: { title: 'Reuters Crypto', region: 'en', domain: 'reuters.com' },
    published_at: new Date(Date.now() - 18000000).toISOString(),
    slug: 'central-bank-digital-currency',
    currencies: [{ code: 'BTC', title: 'Bitcoin', slug: 'bitcoin', url: '' }],
    votes: { positive: 92, negative: 18, important: 45, liked: 71, disliked: 11, lol: 2, toxic: 1, saved: 49, comments: 41 },
    kind: 'news' as const,
    domain: 'cbdc.com',
    tags: ['cbdc', 'central-bank', 'digital-currency', 'regulation'],
  },
  {
    id: '7',
    title: 'Layer 2 Solutions Gain Traction as Gas Fees Decrease',
    url: 'https://layer2.com',
    source: { title: 'CoinDesk', region: 'en', domain: 'coindesk.com' },
    published_at: new Date(Date.now() - 21600000).toISOString(),
    slug: 'layer2-solutions-gas-fees',
    currencies: [
      { code: 'ETH', title: 'Ethereum', slug: 'ethereum', url: '' },
      { code: 'MATIC', title: 'Polygon', slug: 'polygon', url: '' },
    ],
    votes: { positive: 105, negative: 7, important: 33, liked: 78, disliked: 5, lol: 1, toxic: 0, saved: 52, comments: 34 },
    kind: 'news' as const,
    domain: 'layer2.com',
    tags: ['layer2', 'ethereum', 'gas-fees', 'scaling'],
  },
];

const LiveNewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API loading delay
    const timer = setTimeout(() => {
      setNews(mockNews);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-white/10 rounded mb-4"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-white/10 rounded"></div>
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
        <Newspaper className="h-5 w-5 text-cyan-400" />
        <h3 className="text-lg font-semibold text-white">Live News Feed</h3>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {news.map((item) => (
          <div key={item.id} className="border-b border-white/5 pb-4 last:border-b-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-white mb-1 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 mb-2">
                  {item.source.title} • {new Date(item.published_at).toLocaleDateString()}
                </p>
                {item.currencies.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {item.currencies.slice(0, 3).map((currency) => (
                      <span
                        key={currency.code}
                        className="text-xs bg-cyan-400/10 text-cyan-400 px-2 py-1 rounded"
                      >
                        {currency.code}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default LiveNewsFeed;