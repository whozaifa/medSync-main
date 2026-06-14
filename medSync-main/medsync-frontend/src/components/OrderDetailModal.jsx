import React, { useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';

const OrderDetailModal = ({ order, onClose }) => {
  if (!order) return null;

  const [orderStatus, setOrderStatus] = useState(order.orderStatus);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusUpdateError, setStatusUpdateError] = useState(null);
  const orderItems = order.orderItems || [];

  const handleCloseModal = () => {
    onClose();
  };

  const handleStatusChange = (e) => {
    setOrderStatus(e.target.value);
  };

  const handleUpdateStatus = async () => {
    setIsUpdatingStatus(true);
    setStatusUpdateError(null);
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.put(`/api/orders/${order._id}/status`, {
        orderStatus: orderStatus,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // console.log('Order status updated successfully:', response.data);
      toast.success('Order Status Updated Successfully!');

      setIsUpdatingStatus(false);
      onClose(); // Close modal after successful update
      // In a real app, you might want to refresh the orders feed automatically here.

    } catch (error) {
      console.error('Error updating order status:', error.response ? error.response.data : error.message);
      setStatusUpdateError(error.response?.data?.message || 'Failed to update order status.');
      setIsUpdatingStatus(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 dark:bg-gray-900 bg-opacity-75 dark:bg-opacity-80 transition-opacity" aria-hidden="true" onClick={onClose}></div>

        <div className="relative inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white" id="modal-title">
                Order Details - Order ID: {order._id}
              </h3>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Order Date:</span> {new Date(order.orderDate).toLocaleString()}
              </p>
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mt-4">Customer Information:</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Name:</span> {order.deliveryAddress?.name || 'N/A'}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Contact:</span> {order.deliveryAddress?.contactNumber || 'N/A'}
              </p>
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mt-4">Delivery Address:</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {order.deliveryAddress?.streetAddress || 'N/A'}, {order.deliveryAddress?.city || 'N/A'}, {order.deliveryAddress?.state || 'N/A'} {order.deliveryAddress?.postalCode || 'N/A'}
              </p>

              <h4 className="text-md font-semibold text-gray-900 dark:text-white mt-4">Ordered Items:</h4>
              <ul className="mt-2 space-y-1">
                {orderItems.map((item, index) => (
                  <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                    {item.medication?.generic_alternatives && item.medication.generic_alternatives.length > 0 ? (
                      <span className="font-bold">{item.medication.generic_alternatives.join(', ')}</span>
                    ) : (
                      item.medication?.brand_name || 'Medication Name N/A'
                    )}
                     - Quantity: {item.quantity} - Price: ${item.medication?.price || 'N/A'} - Subtotal: ${((item.medication?.price || 0) * item.quantity).toFixed(2)}
                  </li>
                ))}
              </ul>

              <h4 className="text-md font-semibold text-gray-900 dark:text-white mt-4">Order Summary:</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Total Amount:</span> ${order.totalAmount?.toFixed(2) || 'N/A'}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Order Status:</span> {orderStatus || 'N/A'}
              </p>

               {/* Order Status Dropdown */}
               <div className="mt-4">
                <label htmlFor="orderStatus" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Update Status:</label>
                <select
                  id="orderStatus"
                  name="orderStatus"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200"
                  value={orderStatus}
                  onChange={handleStatusChange}
                  disabled={isUpdatingStatus}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                {statusUpdateError && <p className="text-red-500 text-xs italic mt-1">{statusUpdateError}</p>}
              </div>

            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 hover:bg-blue-700 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={handleUpdateStatus}
              disabled={isUpdatingStatus}
            >
              {isUpdatingStatus ? 'Updating Status...' : 'Update Status'}
            </button>
            <button
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-700 shadow-sm px-4 py-2 bg-white dark:bg-gray-800 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;