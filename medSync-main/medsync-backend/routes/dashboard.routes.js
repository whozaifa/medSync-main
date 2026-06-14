// medsync-backend/routes/dashboard.routes.js
import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/order.model.js'; // Import Order model
import { verifyToken } from '../middleware/authMiddleware.js'; // Import verifyToken

const router = express.Router();

// Middleware to verify token - protect dashboard routes
router.use(verifyToken); // Ensure seller is authenticated

// GET Seller Dashboard Data
router.get('/seller-dashboard-data', async (req, res) => { // Protected route for seller dashboard data
  try {
    const sellerId = req.userId; // Seller ID from verifyToken middleware

    // **1. Count New Orders (Last 24 Hours)**
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago
    const newOrdersCount = await Order.countDocuments({
      sellerId: sellerId,
      orderDate: { $gte: twentyFourHoursAgo } // Orders placed in last 24 hours
    });

    // **2. Count Total Orders**
    const totalOrdersCount = await Order.countDocuments({ sellerId: sellerId });

    // **3. Count Pending Orders**
    const pendingOrdersCount = await Order.countDocuments({ sellerId: sellerId, orderStatus: 'Pending' });


    const dashboardData = {
      newOrders: newOrdersCount,
      totalOrders: totalOrdersCount,
      pendingOrders: pendingOrdersCount,
      // Add more dashboard metrics here as needed
    };

    res.status(200).json(dashboardData); // Respond with dashboard data

  } catch (error) {
    console.error('Error fetching seller dashboard data:', error);
    res.status(500).json({ message: 'Failed to fetch seller dashboard data.', error: error.message });
  }
});
  
  router.get('/seller-new-orders-feed', verifyToken, async (req, res) => { // Protected route
    try {
      const sellerId = req.userId; // Seller ID from verifyToken middleware
  
      // Fetch new orders for the seller, placed in the last 24 hours, sorted by orderDate (newest first)
      const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const newOrders = await Order.find({
        sellerId: sellerId,
        orderDate: { $gte: twentyFourHoursAgo }
      })
      .sort({ orderDate: -1 }) // Sort by orderDate in descending order (newest first)
      .limit(10) // Limit to last 10 new orders (adjust limit as needed)
      .populate('userId', 'name') // Populate customer name (optional, for display)
      .populate('orderItems.medication')
    
      .select('orderDate totalAmount deliveryAddress orderItems orderStatus'); // Select fields to return (optimize data transfer)
  
  
      res.status(200).json(newOrders); // Respond with the array of new orders
  
    } catch (error) {
      console.error('Error fetching real-time new orders feed:', error);
      res.status(500).json({ message: 'Failed to fetch new orders feed.', error: error.message });
    }
});

export default router;