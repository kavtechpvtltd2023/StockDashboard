# Stock & ETF Dashboard

A comprehensive web application for viewing stock and ETF information with detailed charts, financial metrics, and market data. Supports both US and Australian markets.

## Features

### 🏠 Home Dashboard
- **Global Search**: Search for stocks and ETFs by ticker symbol or company name
- **Market Overview**: Real-time market data for popular stocks and ETFs
- **Quick Navigation**: Easy access to stock and ETF dashboards
- **Market Status**: Live indicators for US and Australian market status

### 📈 Stock Dashboard
- **Stock Search**: Find stocks by ticker symbol or company name
- **Interactive Charts**: Price movement and volume charts with multiple time periods
- **Financial Metrics**: Market cap, P/E ratio, dividend yield, volume
- **Company Information**: Sector, industry, exchange, and detailed descriptions
- **Price Statistics**: High, low, average, and range calculations

### 📊 ETF Dashboard
- **ETF Search**: Find ETFs by ticker symbol or name
- **Holdings Analysis**: Detailed breakdown of ETF holdings with pie charts
- **Performance Metrics**: 1M, 3M, 6M, 1Y, 3Y, 5Y performance data
- **ETF Information**: Issuer, inception date, expense ratio, assets under management
- **Top Holdings**: List of top holdings with weights and market values

### 🌍 Market Support
- **US Markets**: NASDAQ, NYSE, and other US exchanges
- **Australian Markets**: ASX and other Australian exchanges
- **Multi-Currency**: Support for USD and AUD currencies

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS for modern, responsive design
- **Charts**: Recharts for interactive data visualization
- **Icons**: Lucide React for beautiful icons
- **Routing**: React Router for navigation
- **HTTP Client**: Axios for API requests

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd stock-etf-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm start` - Start the development server
- `npm build` - Build the application for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (not recommended)

## Usage

### Searching for Stocks
1. Navigate to the **Stocks** section
2. Enter a ticker symbol (e.g., AAPL, MSFT, BHP) or company name
3. Select from the search results
4. View detailed charts, metrics, and company information

### Searching for ETFs
1. Navigate to the **ETFs** section
2. Enter an ETF ticker symbol (e.g., SPY, VAS, QQQ) or name
3. Select from the search results
4. View holdings breakdown, performance metrics, and expense information

### Chart Features
- **Time Periods**: 1W, 1M, 3M, 6M, 1Y, 5Y
- **Interactive Tooltips**: Hover over charts for detailed information
- **Price Statistics**: High, low, average, and range calculations
- **Volume Analysis**: Trading volume visualization

## Sample Data

The application includes sample data for demonstration:

### Stocks
- **AAPL** (Apple Inc.) - US Technology
- **MSFT** (Microsoft Corporation) - US Technology  
- **BHP** (BHP Group Limited) - Australian Mining

### ETFs
- **SPY** (SPDR S&P 500 ETF Trust) - US Large Cap
- **VAS** (Vanguard Australian Shares Index ETF) - Australian Market

## API Integration

The current version uses mock data for demonstration. To integrate with real financial APIs:

1. **Alpha Vantage**: Free tier available for stock data
2. **Yahoo Finance**: Comprehensive financial data
3. **IEX Cloud**: Real-time and historical data
4. **Polygon.io**: Real-time market data

Update the `src/services/api.ts` file to connect to your preferred API provider.

## Customization

### Adding New Stocks/ETFs
1. Update the mock data in `src/services/api.ts`
2. Add new entries to `mockStocks` or `mockETFs` objects
3. Include all required fields as defined in the TypeScript interfaces

### Styling
- Modify `tailwind.config.js` for theme customization
- Update component styles in individual component files
- Use Tailwind CSS classes for responsive design

### Charts
- Customize chart colors and styling in chart components
- Modify chart types and configurations in `StockChart.tsx`
- Add new chart types as needed

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in the project directory

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation for common questions
- Review the code comments for implementation details

---

**Note**: This application uses mock data for demonstration purposes. For production use, integrate with real financial data APIs and ensure compliance with relevant financial regulations.
