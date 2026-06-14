// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun, faShoppingCart, faBars, faTimes, faCapsules, faUser, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../contexts/CartContext';
import api from '../utils/api';

import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
config.autoAddCss = false;

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userType, setUserType] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserType = async () => {
      try {
        // Try user profile first
        const res = await api.get('/api/user/profile');
        setUserType(res.data.userType);
      } catch (err) {
        // If user profile fails, try seller profile
        try {
          const res = await api.get('/api/sellers/profile');
          setUserType(res.data.userType);
        } catch (err2) {
          setUserType(null);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchUserType();
  }, []);

  const handleLogout = () => {
    api.post('/api/auth/logout')
      .then(() => {
        navigate('/login', { replace: true });
      })
      .catch(() => {
        // Even if the logout request fails, redirect to login
        navigate('/login', { replace: true });
      });
  };

  // Closes mobile menu when a link is clicked
  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  // Common classes for nav links with interactive hover effects.
  const navLinkClass =
    "ml-0 lg:ml-6 block lg:inline-block px-3 py-2 rounded-lg transition-all duration-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:scale-105 font-medium text-base lg:text-sm text-center break-words font-urbanist";
  const navLinkActiveClass =
    "text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40 font-bold underline";

  const renderNavLinks = () => {
    if (loading) {
      return <span className="text-gray-600 dark:text-gray-300">Loading...</span>;
    }
    if (userType === 'user') {
      return (
        <>
          <NavLink to="/medication-reminders" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Medication Reminders</NavLink>
          <NavLink to="/vaccination-alerts" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Vaccination Alerts</NavLink>
          <NavLink to="/medication-search" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Medication Search</NavLink>
          <NavLink to="/calorie-tracker" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Calorie Tracker</NavLink>
          <NavLink to="/community" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Community Page</NavLink>
          <NavLink to="/hospital-locator" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Hospital Locator</NavLink>
          <NavLink to="/cart" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} relative ${isActive ? navLinkActiveClass : ''}` }>
            <FontAwesomeIcon icon={faShoppingCart} className="text-gray-700 dark:text-gray-300 text-xl" />
            <span className="absolute top-[-8px] right-[-8px] bg-red-500 text-white text-xs rounded-full px-2 py-0.5">{cartItems.length}</span>
          </NavLink>
          <button
            onClick={() => {
              handleLogout();
              handleMobileLinkClick();
            }}
            className={`${navLinkClass} text-blue-500 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Logout
          </button>
        </>
      );
    } else if (userType === 'seller') {
      return (
        <>
          <NavLink to="/seller/dashboard" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Seller Dashboard</NavLink>
          <button
            onClick={() => {
              handleLogout();
              handleMobileLinkClick();
            }}
            className={`${navLinkClass} text-blue-500 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Logout
          </button>
        </>
      );
    } else {
      return (
        <>
          <NavLink to="/login" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Login</NavLink>
          <NavLink to="/signup" onClick={handleMobileLinkClick} className={({ isActive }) => `${navLinkClass} ${isActive ? navLinkActiveClass : ''}`}>Signup</NavLink>
        </>
      );
    }
  };

  return (
    <>
      {/* Fixed header with preserved fade‑in animation */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-gray-100/90 dark:bg-gray-800/90 py-4 transition-colors duration-300 animate-fadeInDown shadow-lg backdrop-blur"
        style={{ animationDuration: '0.5s' }}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <span
            onClick={() => {
              handleMobileLinkClick();
              if (userType === 'user') {
                navigate('/home', { replace: true });
              } else if (userType === 'seller') {
                navigate('/seller/dashboard', { replace: true });
              } else {
                navigate('/', { replace: true });
              }
            }}
            className="flex items-center gap-1 sm:gap-2 group cursor-pointer"
            aria-label="MedSync Home"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 shadow-lg group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faCapsules} className="text-white text-lg sm:text-2xl drop-shadow" />
            </span>
            <span className="text-lg sm:text-2xl font-extrabold font-poppins bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight drop-shadow group-hover:brightness-125 transition-all dark:from-green-300 dark:via-blue-400 dark:to-purple-400">
              MedSync
            </span>
          </span>
          <div className="flex items-center">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center">
              {renderNavLinks()}
              <button
                onClick={toggleTheme}
                className="ml-4 w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Toggle dark mode"
              >
                {theme === 'light' ? (
                  <FontAwesomeIcon icon={faMoon} className="text-gray-700 dark:text-gray-300" />
                ) : (
                  <FontAwesomeIcon icon={faSun} className="text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </nav>
            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={toggleTheme}
                className="mr-2 w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Toggle dark mode"
              >
                {theme === 'light' ? (
                  <FontAwesomeIcon icon={faMoon} className="text-gray-700 dark:text-gray-300" />
                ) : (
                  <FontAwesomeIcon icon={faSun} className="text-gray-700 dark:text-gray-300" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
                className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-200 dark:bg-gray-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                {mobileMenuOpen ? (
                  <FontAwesomeIcon icon={faTimes} className="text-gray-700 dark:text-gray-300" />
                ) : (
                  <FontAwesomeIcon icon={faBars} className="text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16"></div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ease-in-out ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-blue-100/80 via-green-100/80 to-purple-100/80 dark:from-gray-900/80 dark:via-gray-800/80 dark:to-gray-900/80 backdrop-blur-lg transition-all duration-300 ${mobileMenuOpen ? '' : 'opacity-0'}`}
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        {/* Drawer */}
        <nav
          className={`absolute top-0 right-0 h-full w-11/12 max-w-sm bg-white/95 dark:bg-gray-900/95 shadow-2xl rounded-l-3xl p-8 flex flex-col gap-6 transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          tabIndex={mobileMenuOpen ? 0 : -1}
          aria-label="Mobile navigation menu"
        >
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-3xl focus:outline-none"
            aria-label="Close menu"
            tabIndex={mobileMenuOpen ? 0 : -1}
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
          <div className="flex flex-col space-y-4 mt-8">
            {renderNavLinks()}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
