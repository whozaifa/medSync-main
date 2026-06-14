import React, { useState, useEffect } from 'react';
import CartItemsList from '../components/CartItemsList';
import { useCart } from '../contexts/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCreditCard } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const [address, setAddress] = useState({ /* ... address state - same as before ... */ });
  const [errors, setErrors] = useState({});
  const [selectedSeller, setSelectedSeller] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [sellers, setSellers] = useState([]);
  const [loadingSellers, setLoadingSellers] = useState(false);
  const [sellerError, setSellerError] = useState(null);
  const [sellerStates, setSellerStates] = useState([]); // State for dynamically fetched states
  const [loadingStates, setLoadingStates] = useState(false); // Loading state for states
  const [stateError, setStateError] = useState(null); // Error state for state fetching

  const [isPlacingOrder, setIsPlacingOrder] = useState(false); // Loading state for order placement
  const [orderError, setOrderError] = useState(null); // Error state for order placement
  const navigate = useNavigate(); // Hook for navigation
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);


  useEffect(() => {
    const fetchStates = async () => {
      setLoadingStates(true);
      setStateError(null);
      try {
        const token = localStorage.getItem('authToken');
        const response = await api.get('/api/sellers/states', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSellerStates(response.data); // Update sellerStates with fetched states
        setLoadingStates(false);
      } catch (error) {
        console.error('Error fetching seller states:', error);
        setStateError(error.response?.data?.message || 'Failed to load states.');
        setSellerStates([]); // Clear states on error
        setLoadingStates(false);
      }
    };

    fetchStates(); // Fetch states when component mounts
  }, []);

  const fetchSellersByState = async (state) => {
    if (!state) {
      setSellers([]); // Clear sellers if no state selected
      return;
    }

    setLoadingSellers(true);
    setSellerError(null);
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.get(`/api/sellers/by-state/${state}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSellers(response.data); // Update sellers state with fetched data
      setLoadingSellers(false);
    } catch (error) {
      console.error('Error fetching sellers:', error);
      setSellerError(error.response?.data?.message || 'Failed to load sellers.');
      setSellers([]); // Clear sellers on error
      setLoadingSellers(false);
    }
  };
  const sellerOptions = [
    { id: 'seller1', name: 'Seller A', state: 'State X' },
    { id: 'seller2', name: 'Seller B', state: 'State Y' },
    // ... rest of sellerOptions ...
  ];

  const handleStateChange = (e) => {
    const newState = e.target.value;
    setSelectedState(newState); // Update selectedState immediately
    fetchSellersByState(newState); // Fetch sellers for the selected state
    setSelectedSeller(''); // Clear selected seller when state changes
  };

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!address.name.trim()) {
      tempErrors.name = 'Full Name is required';
      isValid = false;
    }
    if (!address.contactNumber.trim()) {
      tempErrors.contactNumber = 'Contact Number is required';
      isValid = false;
    } else if (!/^\d{10}$/.test(address.contactNumber.trim())) {
      tempErrors.contactNumber = 'Contact Number must be a 10-digit number.';
      isValid = false;
    }
    if (!address.streetAddress.trim()) {
      tempErrors.streetAddress = 'Street Address is required';
      isValid = false;
    }
    if (!address.city.trim()) {
      tempErrors.city = 'City is required';
      isValid = false;
    }
    if (!address.state.trim()) {
      tempErrors.state = 'State is required';
      isValid = false;
    }
    if (!address.postalCode.trim()) {
      tempErrors.postalCode = 'Postal Code is required';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };


  const handlePlaceOrder = async () => {
    if (validateForm()) {
      setIsPlacingOrder(true);
      setOrderError(null);
      const token = localStorage.getItem('authToken');
      try {
        const response = await api.post('/api/orders', {
          sellerId: selectedSeller,
          deliveryAddress: address,
          cartItems: cartItems.map(item => ({  // <---- **Corrected cartItems mapping**
            medication: item, // <---- **Nest the entire 'item' object under 'medication'**
            quantity: item.quantity 
          })), 
          totalAmount: cartTotal,
        }, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // console.log('Order placed successfully:', response.data);
        // Basic success feedback

        clearCart(); // Clear cart after successful order
        setIsPlacingOrder(false); // Re-enable button
        navigate(`/order-confirmation?orderId=${response.data.orderId}`, { replace: true });

      } catch (error) {
        console.error('Error placing order:', error.response ? error.response.data : error.message);
        setOrderError(error.response?.data?.message || 'Failed to place order. Please try again.'); // Set order error message
        setIsPlacingOrder(false); // Re-enable button even on error
      }
    } else {
      toast.error('Please fill in all required fields correctly.'); // Validation errors - toast
    }
  };


  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };


  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8"
    >
      {/* Hero Card */}
      <div className="max-w-2xl mx-auto mb-10 p-8 rounded-3xl shadow-2xl bg-gradient-to-r from-blue-500 via-green-400 to-purple-500 dark:from-blue-900 dark:via-green-800 dark:to-purple-900 flex items-center gap-4">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/30 shadow-lg">
          <FontAwesomeIcon icon={faCreditCard} className="text-white text-3xl drop-shadow" />
        </span>
        <div>
          <h2 className="text-3xl font-extrabold text-white drop-shadow mb-1">Checkout</h2>
          <p className="text-white/80 font-medium">Enter your details and place your order securely.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Delivery Address Form */}
        <div className="mb-8 p-8 bg-white/90 dark:bg-gray-800/90 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 backdrop-blur">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Delivery Address</h3>
          <form className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
              <div className="mt-1">
                <input type="text" id="name" name="name" value={address.name} className={`shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2 ${errors.name ? 'border-red-500' : ''}`} onChange={handleInputChange} />
                {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name}</p>}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Contact Number</label>
              <div className="mt-1">
                <input type="tel" id="contactNumber" name="contactNumber" value={address.contactNumber} className={`shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2 ${errors.contactNumber ? 'border-red-500' : ''}`} onChange={handleInputChange} />
                {errors.contactNumber && <p className="text-red-500 text-xs italic mt-1">{errors.contactNumber}</p>}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="streetAddress" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Street Address</label>
              <div className="mt-1">
                <textarea id="streetAddress" name="streetAddress" rows="3" value={address.streetAddress} className={`shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2 ${errors.streetAddress ? 'border-red-500' : ''}`} onChange={handleInputChange} />
                {errors.streetAddress && <p className="text-red-500 text-xs italic mt-1">{errors.streetAddress}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
              <div className="mt-1">
                <input type="text" id="city" name="city" value={address.city} className={`shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2 ${errors.city ? 'border-red-500' : ''}`} onChange={handleInputChange} />
                {errors.city && <p className="text-red-500 text-xs italic mt-1">{errors.city}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 dark:text-gray-300">State</label>
              <div className="mt-1">
                <input type="text" id="state" name="state" value={address.state} className={`shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2 ${errors.state ? 'border-red-500' : ''}`} onChange={handleInputChange} />
                {errors.state && <p className="text-red-500 text-xs italic mt-1">{errors.state}</p>}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Postal Code</label>
              <div className="mt-1">
                <input type="text" id="postalCode" name="postalCode" value={address.postalCode} className={`shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2 ${errors.postalCode ? 'border-red-500' : ''}`} onChange={handleInputChange} />
                {errors.postalCode && <p className="text-red-500 text-xs italic mt-1">{errors.postalCode}</p>}
              </div>
            </div>
          </form>
        </div>

        {/* Seller Selection - Dynamic from API - STATES and SELLERS */}
        <div className="mb-8 p-8 bg-white/90 dark:bg-gray-800/90 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 backdrop-blur">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Select Seller</h3>

          {/* State Selection Dropdown - Now dynamic options from API */}
          <div className="mb-4">
            <label htmlFor="sellerState" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select State:</label>
            {loadingStates && <p className="text-gray-600 dark:text-gray-400">Loading states...</p>}
            {stateError && <p className="text-red-500">{stateError}</p>}
            {!loadingStates && !stateError && (
              <select
                id="sellerState"
                name="sellerState"
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200 py-3 px-4 mb-2"
                value={selectedState}
                onChange={handleStateChange} // Use handleStateChange to fetch sellers
                disabled={loadingStates} // Disable dropdown while loading states
              >
                <option value="">-- Select a State --</option>
                {/* Dynamic State Options from sellerStates state */}
                {sellerStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            )}
          </div>

          {/* Seller List - Now dynamically fetched from API based on selected state */}
          {loadingSellers && <p className="text-gray-600 dark:text-gray-400">Loading sellers...</p>}
          {sellerError && <p className="text-red-500">{sellerError}</p>}

          {!loadingSellers && !sellerError && selectedState && (
            <div className="space-y-2">
              {sellers.length > 0 ? (
                sellers.map(seller => (
                  <div key={seller._id} className="flex items-center">
                    <input
                      id={`seller-${seller._id}`}
                      type="radio"
                      name="seller"
                      value={seller._id}
                      className="form-radio h-4 w-4 text-blue-600 focus:ring-blue-500 dark:focus:ring-offset-gray-800 dark:focus:ring-blue-600 mr-2"
                      onChange={() => setSelectedSeller(seller._id)}
                    />
                    <label htmlFor={`seller-${seller._id}`} className="text-sm text-gray-700 dark:text-gray-300">{seller.name} ({seller.state})</label>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">No sellers available in {selectedState}.</p>
              )}
            </div>
          )}
        </div>

        {/* Order Summary - Corrected "Place Order" Link with disabled and loading text */}
        {cartItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-10 p-8 bg-white/90 dark:bg-gray-800/90 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 backdrop-blur"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
            <div className="flex justify-between mb-2">
              <span className="font-medium text-gray-700 dark:text-gray-300">Subtotal:</span>
              <span className="font-semibold text-gray-900 dark:text-white">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="font-medium text-gray-700 dark:text-gray-300">Shipping:</span>
              <span className="font-semibold text-gray-900 dark:text-white">Calculated at checkout</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xl font-bold text-gray-900 dark:text-white">Total:</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">${cartTotal.toFixed(2)}</span>
            </div>
            {orderError && <p className="text-red-500 mb-3">{orderError}</p>}
            <Link
              to="#"
              onClick={e => { e.preventDefault(); handlePlaceOrder(); }}
              className={`mt-8 block bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 w-full text-center ${isPlacingOrder ? 'opacity-50 cursor-wait pointer-events-none' : ''}`}
              disabled={isPlacingOrder}
              aria-disabled={isPlacingOrder}
            >
              {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
            </Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CheckoutPage;