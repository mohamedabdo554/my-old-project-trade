# 🚀 Crypto Trading & News Intelligence Terminal

A production-ready cryptocurrency trading and news intelligence platform built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## ✨ Features

- **Ultra-Dark Futuristic Theme**: Sleek #050505 background with cyan (#00f2ff) accents
- **Multi-Page Application**: Login, Register, Dashboard (The Pulse), Market pages
- **Bento Grid Dashboard**: Beautiful grid layout with:
  - Trending Coins
  - Live News Feed
  - Market Cap Overview
  - Top Gainers (24h)
- **Mock Authentication**: Secure route protection with localStorage persistence
- **Real-time Data**: Integration with CoinGecko API and CryptoPanic News API
- **Smooth Animations**: Framer Motion page transitions and spring hover effects
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Search Functionality**: Filter cryptocurrencies in the Market page

## 🛠️ Tech Stack

- **React 19** - UI Library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Framer Motion** - Animations
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Recharts** - Charts

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API Keys:**
   
   Open `src/services/cryptoPanic.ts` and replace `YOUR_CRYPTO_PANIC_API_KEY` with your actual CryptoPanic API key:
   ```typescript
   const API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
   ```
   
   Get your free API key at: https://cryptopanic.com/developers/api/

## 🚀 Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` or `http://localhost:5174` (if port 5173 is in use)

## 📖 Usage

### Authentication

1. **Register**: Create a new account on the Register page
2. **Login**: Sign in with your credentials
3. **Auto-redirect**: Automatically redirects to Dashboard after login

### Dashboard (The Pulse)

View real-time market intelligence:
- **Trending Coins**: Top trending cryptocurrencies
- **Live News Feed**: Latest crypto news with sentiment indicators
- **Market Cap Overview**: Global market statistics and distribution
- **Top Gainers**: Highest performing coins in the last 24 hours

### Market Page

- Browse all cryptocurrencies sorted by market cap
- Search for specific coins by name or symbol
- View detailed information: price, 24h change, market cap, volume
- Color-coded price changes (green for gains, red for losses)

## 🎨 Design System

### Colors
- **Background**: `#050505` (Ultra-Dark)
- **Primary Accent**: `#00f2ff` (Cyan Glow)
- **Card Background**: `bg-white/5` with `backdrop-blur-md`
- **Borders**: `border-white/10`
- **Success**: `text-green-400`
- **Error**: `text-red-400`

### Layout
- **Bento Grid**: Responsive grid system using CSS Grid
- **Frosted Glass**: All cards use backdrop-blur for depth
- **Spring Animations**: Hover effects with spring physics

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx       # Navigation bar
│   ├── ProtectedRoute.tsx  # Route authentication wrapper
│   ├── TrendingCoins.tsx   # Trending coins widget
│   ├── LiveNewsFeed.tsx    # News feed widget
│   ├── MarketCapOverview.tsx  # Market stats widget
│   └── TopGainers.tsx      # Top gainers widget
├── pages/               # Page components
│   ├── Login.tsx        # Login page
│   ├── Register.tsx     # Registration page
│   ├── Dashboard.tsx    # Main dashboard
│   ├── Market.tsx       # Market data page
│   └── CoinDetails.tsx  # Coin details page (placeholder)
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication context
├── services/            # API services
│   ├── coinGecko.ts     # CoinGecko API integration
│   └── cryptoPanic.ts   # CryptoPanic News API
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared types
├── utils/               # Utility functions
│   └── cn.ts            # Tailwind class merger
├── App.tsx              # Main app component
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## 🔐 Authentication

The application uses a mock authentication system with localStorage:
- User data is stored in localStorage for persistence
- Protected routes automatically redirect to login
- Logout clears all stored data

**Note**: For production, replace with a real backend authentication service.

## 🌐 API Integration

### CoinGecko API (Free Tier)
- **Trending Coins**: `/search/trending`
- **Global Market Data**: `/global`
- **Coin Markets**: `/coins/markets`
- **Rate Limit**: Approximately 10-30 calls/minute

### CryptoPanic News API
- **News Feed**: `/posts/`
- **Requires API Key**: Free tier available
- **Features**: Sentiment analysis, currency tags, source information

## 🎯 Future Enhancements

- [ ] Complete Coin Details page with charts
- [ ] Portfolio tracking
- [ ] Price alerts
- [ ] Advanced filtering and sorting
- [ ] Dark/Light theme toggle
- [ ] Real authentication backend
- [ ] WebSocket for real-time price updates
- [ ] Trading simulation

## 📝 License

MIT License - feel free to use this project for learning or production.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🐛 Troubleshooting

### API Rate Limiting
If you encounter rate limiting errors, try:
- Reducing API call frequency
- Implementing caching
- Upgrading to a paid API tier

### Build Errors
If you encounter build errors:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📧 Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ by Senior Full-Stack Developer**
