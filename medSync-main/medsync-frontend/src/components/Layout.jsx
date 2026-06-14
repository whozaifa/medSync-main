// src/components/Layout.jsx
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { ThemeProvider } from '../contexts/ThemeContext';
import HealthbotWidget from './HealthbotWidget';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const hideHeader = location.pathname === '/login' || location.pathname === '/signup';
  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-all duration-300">
        {!hideHeader && <Header />}
        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
        <HealthbotWidget />
      </div>
    </ThemeProvider>
  );
};

export default Layout;
