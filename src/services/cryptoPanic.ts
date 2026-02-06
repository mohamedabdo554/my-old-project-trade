// src/services/cryptoPanic.ts

import axios from 'axios';
import type { NewsItem } from '../types';

const API_KEY = 'YOUR_CRYPTO_PANIC_API_KEY'; // Replace with actual API key
const BASE_URL = 'https://cryptopanic.com/api/v1';

export const cryptoPanicApi = axios.create({
  baseURL: BASE_URL,
  params: {
    auth_token: API_KEY,
  },
});

export const getNews = async (page: number = 1, limit: number = 20): Promise<NewsItem[]> => {
  const response = await cryptoPanicApi.get('/posts/', {
    params: {
      page,
      limit,
      public: true,
    },
  });
  return response.data.results;
};