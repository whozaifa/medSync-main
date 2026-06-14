import React from 'react';
import CartItemsList from '../components/CartItemsList';
import { useCart } from '../contexts/CartContext'; // Import useCart hook
import { Link } from 'react-router-dom'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';

const CartPage = () => {
  const { cartItems } = useCart(); // Use the useCart hook to get cartItems from context

  // Calculate total cart value based on cartItems from context
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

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
          <FontAwesomeIcon icon={faShoppingCart} className="text-white text-3xl drop-shadow" />
        </span>
        <div>
          <h2 className="text-3xl font-extrabold text-white drop-shadow mb-1">Shopping Cart</h2>
          <p className="text-white/80 font-medium">Review your selected items and proceed to checkout.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <CartItemsList cartItems={cartItems} /> {/* Pass cartItems from context */}
        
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
            
            <Link
              to="/checkout"
              className="mt-8 block bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 w-full text-center"
            >
              Proceed to Checkout
            </Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CartPage;