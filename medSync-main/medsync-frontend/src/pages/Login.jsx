// src/pages/Login.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';

const loaderMessages = [
  "Please be patient, processing your login...",
  "Backend may sometimes take time due to spin down. This could take up to 50 seconds...",
  "Almost there, thanks for waiting...",
  "Hang tight, finishing up your login..."
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('user'); // Default to 'user'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(loaderMessages[0]);
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  // Rotate loader messages every 5 seconds while loading with a fade effect
  useEffect(() => {
    let interval;
    if (loading) {
      let index = 0;
      interval = setInterval(() => {
        // Trigger fade out
        setFade(false);
        // After fade out duration, update the message and fade in
        setTimeout(() => {
          index = (index + 1) % loaderMessages.length;
          setLoadingMessage(loaderMessages[index]);
          setFade(true);
        }, 500); // 500ms fade out duration
      }, 5000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError('Email is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    setLoading(true);
    try {
      const loginEndpoint = `/api/auth/login/${userType}`; // Dynamically construct endpoint based on userType
      const response = await api.post(loginEndpoint, {
        email,
        password,
      });

      toast.success(`${response.data.userType.charAt(0).toUpperCase() + response.data.userType.slice(1)} login successful!`);
      if (response.data.userType === 'user') {
        navigate('/home', { replace: true });
      } else if (response.data.userType === 'seller') {
        navigate('/seller/dashboard', { replace: true });
      }
    } catch (error) {
      console.error('Login failed:', error.response ? error.response.data : error.message);
      setError(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleUserTypeChange = (e) => {
    setUserType(e.target.value);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-md p-10 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-2xl shadow-2xl transform transition-all duration-300 hover:shadow-3xl border border-gray-100 dark:border-gray-700">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800 dark:text-white mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          MedSync Login
        </h2>
        {error && <p className="text-red-500 text-sm mb-6 text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Role Selection */}
          <div className="flex justify-center mb-6 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
            <label className="inline-flex items-center mr-8">
              <input
                type="radio"
                className="form-radio h-5 w-5 text-blue-600 focus:ring-blue-500"
                name="loginUserType"
                value="user"
                checked={userType === 'user'}
                onChange={handleUserTypeChange}
              />
              <span className="ml-3 text-gray-700 dark:text-gray-300 font-medium">User</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                className="form-radio h-5 w-5 text-blue-600 focus:ring-blue-500"
                name="loginUserType"
                value="seller"
                checked={userType === 'seller'}
                onChange={handleUserTypeChange}
              />
              <span className="ml-3 text-gray-700 dark:text-gray-300 font-medium">Seller</span>
            </label>
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Login
            </button>
          </div>
          <div className="text-center pt-4">
            <Link to="/signup" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200 hover:underline">
              Don't have an account? Sign Up
            </Link>
          </div>
        </form>
      </div>

      {/* Loader Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-50 p-6">
          <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl">
            {/* Spinner */}
            <svg
              className="animate-spin h-12 w-12 text-blue-600 mb-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              ></path>
            </svg>
            {/* Animated Loader Message */}
            <p className={`text-gray-700 dark:text-gray-300 text-center px-4 transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'} text-lg sm:text-xl md:text-2xl font-medium`}>
              {loadingMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
