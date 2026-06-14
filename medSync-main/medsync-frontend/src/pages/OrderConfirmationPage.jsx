import React from 'react';
// Import useLocation to get orderId from URL
import { Link, useLocation } from 'react-router-dom';
const OrderConfirmationPage = () => {
  const location = useLocation();
  const orderId = new URLSearchParams(location.search).get('orderId'); // Extract orderId from URL query params

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
        <h2 className="text-2xl font-bold text-green-500 dark:text-green-400 mb-6">Order Placed Successfully!</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Thank you for your order. Your order has been successfully placed and is being processed.
        </p>
        {orderId && (
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Your Order ID is: <span className="font-bold">{orderId}</span>. Please keep this ID for reference.
          </p>
        )}
        <p className="text-gray-700 dark:text-gray-300">
          You will receive a confirmation email shortly with further details.
        </p>
        <Link to="/home" className="inline-block mt-8 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;