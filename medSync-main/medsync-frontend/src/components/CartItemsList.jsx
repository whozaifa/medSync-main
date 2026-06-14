import React from 'react';
import { useCart } from '../contexts/CartContext'; // Import useCart hook
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';

const CartItemsList = ({ cartItems }) => {
  const { removeFromCart, updateQuantity } = useCart(); // Get cart functions

  const handleRemoveFromCart = (medicationName) => {
    removeFromCart(medicationName);
  };

  const incrementQuantity = (medicationName, currentQuantity) => {
    updateQuantity(medicationName, currentQuantity + 1);
  };

  const decrementQuantity = (medicationName, currentQuantity) => {
    if (currentQuantity > 1) {
      updateQuantity(medicationName, currentQuantity - 1);
    }
  };


  return (
    <div>
      {cartItems && cartItems.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/80 dark:bg-gray-800/80 shadow-lg rounded-2xl backdrop-blur border border-gray-100 dark:border-gray-700">
            <thead className="bg-gradient-to-r from-blue-100 via-green-100 to-purple-100 dark:from-blue-900 dark:via-green-900 dark:to-purple-900">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Medication (Generic/Brand)</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Quantity</th> {/* Quantity Selector */}
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Price</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              <AnimatePresence initial={false}>
                {cartItems.map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <td className="px-4 py-4 whitespace-wrap text-sm text-gray-900 dark:text-white">
                      {item.generic_alternatives.length > 0 ? (
                        <>
                          <span className="font-bold">{item.generic_alternatives.join(', ')}</span>
                          {` `}(<span className="text-gray-500 dark:text-gray-400">{item.brand_name}</span>)
                        </>
                      ) : (
                        item.brand_name
                      )}
                    </td>
                    {/* Quantity Selector in Cart */}
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      <div className="flex items-center justify-start bg-gray-100 dark:bg-gray-700 rounded-full px-2 py-1 gap-2 shadow-inner">
                        <button
                          onClick={() => decrementQuantity(item.brand_name, item.quantity)}
                          className="bg-gradient-to-r from-blue-200 to-blue-400 dark:from-blue-800 dark:to-blue-900 text-white font-bold py-1 px-3 rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                        >
                          -
                        </button>
                        <span className="mx-2 text-gray-700 dark:text-gray-300 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => incrementQuantity(item.brand_name, item.quantity)}
                          className="bg-gradient-to-r from-blue-200 to-blue-400 dark:from-blue-800 dark:to-blue-900 text-white font-bold py-1 px-3 rounded-r-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${item.price * item.quantity}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleRemoveFromCart(item.brand_name)}
                        className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400 transition-all duration-200"
                        aria-label="Remove from cart"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-600 dark:text-gray-400">Your cart is empty.</p>
      )}
    </div>
  );
};

export default CartItemsList;