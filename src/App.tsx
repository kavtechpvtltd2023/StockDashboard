import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import StockDashboard from './pages/StockDashboard';
import ETFDashboard from './pages/ETFDashboard';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stocks" element={<StockDashboard />} />
            <Route path="/etfs" element={<ETFDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;