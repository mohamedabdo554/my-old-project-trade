// src/services/coinGecko.ts

import axios from 'axios';
import type { Coin, TrendingCoin, GlobalData } from '../types';

const BASE_URL = 'https://api.coingecko.com/api/v3';

export const coinGeckoApi = axios.create({
  baseURL: BASE_URL,
});

export const getTrendingCoins = async (): Promise<TrendingCoin[]> => {
  const response = await coinGeckoApi.get('/search/trending');
  return response.data.coins;
};

export const getGlobalData = async (): Promise<GlobalData> => {
  const response = await coinGeckoApi.get('/global');
  return response.data.data;
};

export const getCoins = async (page: number = 1, perPage: number = 100): Promise<Coin[]> => {
  const response = await coinGeckoApi.get('/coins/markets', {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: perPage,
      page,
      sparkline: false,
    },
  });
  return response.data;
};

export const getCoinDetails = async (id: string): Promise<Coin> => {
  const response = await coinGeckoApi.get(`/coins/${id}`);
  return response.data;
};