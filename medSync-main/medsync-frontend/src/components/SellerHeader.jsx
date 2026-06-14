import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun, faSignOutAlt, faCapsules } from '@fortawesome/free-solid-svg-icons';
import api from '../utils/api';

const SellerHeader = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    api.post('/api/auth/logout')
      .then(() => {
        navigate('/login', { replace: true });
      })
      .catch(() => {
        navigate('/login', { replace: true });
      });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-100/90 dark:bg-gray-800/90 py-4 transition-colors duration-300 animate-fadeInDown shadow-lg backdrop-blur">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link
            to="/seller/dashboard"
            className="flex items-center gap-2 group"
            aria-label="Seller Dashboard Home"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 shadow-lg group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faCapsules} className="text-white text-2xl drop-shadow" />
            </span>
            <span className="text-2xl font-extrabold font-poppins bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight drop-shadow group-hover:brightness-125 transition-all dark:from-green-300 dark:via-blue-400 dark:to-purple-400">
              Seller Dashboard
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-500"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? (
                <FontAwesomeIcon icon={faMoon} className="text-gray-700 dark:text-gray-300" />
              ) : (
                <FontAwesomeIcon icon={faSun} className="text-gray-700 dark:text-gray-300" />
              )}
            </button>
            <button
              onClick={handleLogout}
              className="text-blue-500 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 hover:from-blue-200 hover:to-purple-200 dark:hover:from-blue-800 dark:hover:to-purple-800 transition-all duration-200 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Logout
            </button>
          </div>
        </div>
      </header>
      <div className="h-16"></div>
    </>
  );
};

export default SellerHeader; 