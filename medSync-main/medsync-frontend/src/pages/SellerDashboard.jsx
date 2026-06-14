import React, { useState, useEffect, useMemo } from 'react';
import api from '../utils/api';

import OrderDetailModal from '../components/OrderDetailModal'; // Import OrderDetailModal
import SellerHeader from '../components/SellerHeader';

const SellerDashboard = () => {
  const [newOrders, setNewOrders] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState(null);

  const [newOrdersFeed, setNewOrdersFeed] = useState([]);
  const [loadingOrdersFeed, setLoadingOrdersFeed] = useState(true);
  const [ordersFeedError, setOrdersFeedError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderDetailModalOpen, setIsOrderDetailModalOpen] = useState(false);
  const [orderStatusFilter, setOrderStatusFilter] = useState('Pending'); // State for order status filter - Default to 'Pending'

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoadingData(true);
      setDataError(null);

      try {
        const response = await api.get('/api/dashboard/seller-dashboard-data');
        const dashboardData = response.data;

        setNewOrders(dashboardData.newOrders || 0);
        setTotalOrders(dashboardData.totalOrders || 0);
        setPendingOrders(dashboardData.pendingOrders || 0);
        setLoadingData(false);

      } catch (error) {
        console.error('Error fetching dashboard data:', error.response ? error.response.data : error.message);
        setDataError(error.response?.data?.message || 'Failed to load dashboard data.');
        setNewOrders(0);
        setTotalOrders(0);
        setPendingOrders(0);
        setLoadingData(false);
      }
    };

    fetchDashboardData();
  }, []);


  const fetchNewOrdersFeed = async () => {
    setLoadingOrdersFeed(true);
    setOrdersFeedError(null);

    try {
      const response = await api.get('/api/dashboard/seller-new-orders-feed');
      setNewOrdersFeed(response.data);
      setLoadingOrdersFeed(false);
    } catch (error) {
      console.error('Error fetching new orders feed:', error.response ? error.response.data : error.message);
      setOrdersFeedError(error.response?.data?.message || 'Failed to load new orders feed.');
      setNewOrdersFeed([]);
      setLoadingOrdersFeed(false);
    }
  };


  useEffect(() => {
    fetchNewOrdersFeed();

    const pollingInterval = setInterval(fetchNewOrdersFeed, 5000);

    return () => clearInterval(pollingInterval);
  }, []);


  const handleViewOrderDetails = (order) => {
    setSelectedOrder(order);
    setIsOrderDetailModalOpen(true);
  };

  const handleCloseOrderDetailModal = () => {
    setIsOrderDetailModalOpen(false);
    setSelectedOrder(null);
  };

  const handleStatusFilterChange = (e) => {
    setOrderStatusFilter(e.target.value);
  };


  const filteredOrdersFeed = useMemo(() => {
    if (orderStatusFilter === 'All') {
      return newOrdersFeed;
    } else {
      return newOrdersFeed.filter(order => order.orderStatus === orderStatusFilter);
    }
  }, [newOrdersFeed, orderStatusFilter]);



  return (
    <>
      <SellerHeader />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10">
        <div className="max-w-6xl mx-auto p-6 md:p-10 rounded-3xl shadow-2xl bg-white/90 dark:bg-gray-900/90 border border-gray-100 dark:border-gray-800 backdrop-blur">
          <h2 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow dark:from-blue-300 dark:to-purple-400 animate-fadeInDown">Seller Dashboard</h2>

          {loadingData && <p className="text-gray-600 dark:text-gray-400">Loading dashboard data...</p>}
          {dataError && <p className="text-red-500">Error: {dataError}</p>}

          {!loadingData && !dataError && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
              {/* Dashboard Cards */}
              <div className="bg-gradient-to-br from-blue-100 via-green-100 to-purple-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 shadow-xl rounded-2xl p-8 border border-blue-200 dark:border-blue-900 backdrop-blur-lg transition-all duration-300 hover:scale-105">
                <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-2">New Orders</h3>
                <p className="text-5xl font-extrabold text-gray-900 dark:text-white mb-2">{newOrders}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Orders placed in the last 24 hours</p>
              </div>

              <div className="bg-gradient-to-br from-purple-100 via-blue-100 to-green-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 shadow-xl rounded-2xl p-8 border border-purple-200 dark:border-purple-900 backdrop-blur-lg transition-all duration-300 hover:scale-105">
                <h3 className="text-lg font-semibold text-purple-700 dark:text-purple-300 mb-2">Total Orders</h3>
                <p className="text-5xl font-extrabold text-gray-900 dark:text-white mb-2">{totalOrders}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Total orders received</p>
              </div>

              <div className="bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 shadow-xl rounded-2xl p-8 border border-green-200 dark:border-green-900 backdrop-blur-lg transition-all duration-300 hover:scale-105">
                <h3 className="text-lg font-semibold text-green-700 dark:text-green-300 mb-2">Pending Orders</h3>
                <p className="text-5xl font-extrabold text-gray-900 dark:text-white mb-2">{pendingOrders}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Orders waiting for processing</p>
              </div>
            </div>
          )}

          {/* New Orders Feed Section */}
          <div className="mt-10">
            <h3 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-300 dark:to-purple-400 animate-fadeInDown">Real-time New Orders Feed</h3>

            {/* Order Status Filter Dropdown */}
            <div className="mb-6 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <label htmlFor="orderStatusFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Filter by Status:</label>
              <select
                id="orderStatusFilter"
                name="orderStatusFilter"
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block sm:text-sm border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-700 dark:text-gray-200"
                value={orderStatusFilter}
                onChange={handleStatusFilterChange}
              >
                <option value="All">All Orders</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            {loadingOrdersFeed && <p className="text-gray-600 dark:text-gray-400">Loading new orders feed...</p>}
            {ordersFeedError && <p className="text-red-500">{ordersFeedError}</p>}

            {!loadingOrdersFeed && !ordersFeedError && filteredOrdersFeed.length > 0 && (
              <div className="overflow-x-auto rounded-2xl shadow-lg">
                <table className="min-w-full bg-white/90 dark:bg-gray-800/90 shadow-md rounded-2xl">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Order ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Order Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Customer Name</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Total Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredOrdersFeed.map(order => (
                      <tr 
                        key={order._id}
                        onClick={() => handleViewOrderDetails(order)}
                        className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors duration-200"
                      >
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{order._id}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{new Date(order.orderDate).toLocaleTimeString()}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{order.deliveryAddress.name}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${order.totalAmount.toFixed(2)}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{order.orderStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!loadingOrdersFeed && !ordersFeedError && filteredOrdersFeed.length === 0 && (
              <p className="text-gray-600 dark:text-gray-400">No new orders in real-time feed yet.</p>
            )}
          </div>

          {/* Order Detail Modal */}
          {isOrderDetailModalOpen && selectedOrder && (
            <OrderDetailModal 
              order={selectedOrder}
              onClose={handleCloseOrderDetailModal}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default SellerDashboard;