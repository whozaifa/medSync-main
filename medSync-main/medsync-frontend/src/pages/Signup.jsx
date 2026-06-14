import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../utils/api'; // ✅ Replace axios with your api instance
import { toast } from 'react-toastify';
const loaderMessages = [
  "Submitting your registration...",
  "Please be patient - this may take a while...",
  "Almost there, finishing your signup...",
  "Hang tight, we're processing your details..."
];

const Signup = () => {
  const [userFormData, setUserFormData] = useState({
    userType: 'user', // Default to user signup
    name: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: '',
    state: '', // For seller
    businessDetails: '', // For seller
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(loaderMessages[0]);
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  // Rotate loader messages every 5 seconds with a fade effect
  useEffect(() => {
    let interval;
    if (loading) {
      let index = 0;
      interval = setInterval(() => {
        setFade(false);
        setTimeout(() => {
          index = (index + 1) % loaderMessages.length;
          setLoadingMessage(loaderMessages[index]);
          setFade(true);
        }, 500);
      }, 5000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [loading]);

  const handleChange = (e) => {
    setUserFormData({ ...userFormData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    // Common Validations (for both User and Seller)
    if (!userFormData.name) {
      tempErrors.name = 'Name is required.';
      isValid = false;
    }
    if (!userFormData.email) {
      tempErrors.email = 'Email is required.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(userFormData.email)) {
      tempErrors.email = 'Email is not valid.';
      isValid = false;
    }
    if (!userFormData.password) {
      tempErrors.password = 'Password is required.';
      isValid = false;
    } else if (userFormData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long.';
      isValid = false;
    }
    if (userFormData.password !== userFormData.confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match.';
      isValid = false;
    }

    // User-specific validations
    if (userFormData.userType === 'user') {
      if (!userFormData.dob) {
        tempErrors.dob = 'Date of Birth is required.';
        isValid = false;
      }
    }

    // Seller-specific validations
    if (userFormData.userType === 'seller') {
      if (!userFormData.state) {
        tempErrors.state = 'State is required.';
        isValid = false;
      }
      if (!userFormData.businessDetails) {
        tempErrors.businessDetails = 'Business Details are required.';
        isValid = false;
      }
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e) => { // Make handleSubmit async
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        const registrationEndpoint = userFormData.userType === 'user'
          ? '/api/auth/register/user'
          : '/api/auth/register/seller';

        const response = await api.post(registrationEndpoint, {
          ...userFormData,
          confirmPassword: undefined // Exclude confirmPassword from registration request
        });

        toast.success(`${userFormData.userType.charAt(0).toUpperCase() + userFormData.userType.slice(1)} signup successful!`);

        // Redirect to dashboard after successful signup
        if (userFormData.userType === 'user') {
          navigate('/home', { replace: true });
        } else if (userFormData.userType === 'seller') {
          navigate('/seller/dashboard', { replace: true });
        }
      } catch (error) {
        console.error(`${userFormData.userType} registration failed:`, error.response ? error.response.data : error.message);
        setErrors(error.response?.data?.errors || { registration: error.response?.data?.message || `Signup failed. Please try again.` });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="w-full max-w-lg p-10 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-2xl shadow-2xl transform transition-all duration-300 hover:shadow-3xl border border-gray-100 dark:border-gray-700">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800 dark:text-white mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Sign Up for MedSync
        </h2>

        <div className="mb-6 text-center bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
          <label className="inline-flex items-center mr-8">
            <input
              type="radio"
              className="form-radio h-5 w-5 text-blue-600 focus:ring-blue-500"
              name="userType"
              value="user"
              checked={userFormData.userType === 'user'}
              onChange={handleChange}
            />
            <span className="ml-3 text-gray-700 dark:text-gray-300 font-medium">User</span>
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              className="form-radio h-5 w-5 text-blue-600 focus:ring-blue-500"
              name="userType"
              value="seller"
              checked={userFormData.userType === 'seller'}
              onChange={handleChange}
            />
            <span className="ml-3 text-gray-700 dark:text-gray-300 font-medium">Seller</span>
          </label>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Common Fields */}
          <div>
            <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Name"
              className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400 ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
              value={userFormData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.name}</p>}
          </div>

          {userFormData.userType === 'user' && (
            <div>
              <label htmlFor="dob" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">Date of Birth</label>
              <input
                type="date"
                id="dob"
                name="dob"
                className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 ${errors.dob ? 'border-red-500 focus:ring-red-500' : ''}`}
                value={userFormData.dob}
                onChange={handleChange}
              />
              {errors.dob && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.dob}</p>}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400 ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
              value={userFormData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400 ${errors.password ? 'border-red-500 focus:ring-red-500' : ''}`}
              value={userFormData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm Password"
              className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400 ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''}`}
              value={userFormData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.confirmPassword}</p>}
          </div>

          {userFormData.userType === 'seller' && (
            <div>
              <label htmlFor="state" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">State</label>
              <input
                type="text"
                id="state"
                name="state"
                placeholder="State"
                className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400 ${errors.state ? 'border-red-500 focus:ring-red-500' : ''}`}
                value={userFormData.state}
                onChange={handleChange}
              />
              {errors.state && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.state}</p>}
            </div>
          )}

          {userFormData.userType === 'seller' && (
            <div>
              <label htmlFor="businessDetails" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">Business Details</label>
              <textarea
                id="businessDetails"
                name="businessDetails"
                placeholder="Business Details"
                rows="3"
                className={`w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-all duration-200 placeholder-gray-400 resize-none ${errors.businessDetails ? 'border-red-500 focus:ring-red-500' : ''}`}
                value={userFormData.businessDetails}
                onChange={handleChange}
              />
              {errors.businessDetails && <p className="text-red-500 text-sm mt-2 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{errors.businessDetails}</p>}
            </div>
          )}

          {errors.registration && <p className="text-red-500 text-xs italic text-center">{errors.registration}</p>}

          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </div>
              ) : (
                'Create Account'
              )}
            </button>
          </div>

          <div className="text-center pt-4">
            <Link to="/login" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200 hover:underline">
              Already have an account? Login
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

export default Signup;
