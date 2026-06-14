// medsync-backend/routes/order.routes.js
import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/order.model.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, async (req, res) => { // Protected route
  try {
    const userId = req.userId; // User ID from verifyToken middleware

    const orderItems = req.body.cartItems; // <--- **Modified: Access orderItems directly from req.body FIRST**

    const { sellerId, deliveryAddress, totalAmount } = req.body; // Destructure other properties

    // **Backend Validation (Basic - Expand in real app)**
    if (!sellerId || !deliveryAddress || !orderItems || !totalAmount || !Array.isArray(orderItems) || orderItems.length === 0) { // <-- Validation now uses 'orderItems' (directly accessed)
      return res.status(400).json({ message: 'Missing or invalid order details.' }); // 400 Bad Request
    }

    // Create new order document
    const newOrder = new Order({
      userId,
      sellerId,
      deliveryAddress,
      orderItems,
      totalAmount,
    });

    // Save the order to the database
    const savedOrder = await newOrder.save();

    res.status(201).json({ message: 'Order placed successfully!', orderId: savedOrder._id }); // 201 Created - success

  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Failed to place order.', error: error.message }); // 500 Internal Server Error
  }
});

router.put('/:orderId/status', verifyToken, async (req, res) => { // Protected route
  try {
    const orderId = req.params.orderId; // Get orderId from URL parameter
    const { orderStatus } = req.body; // Get new orderStatus from request body
    const allowedStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']; // Allowed order statuses - MUST match enum in orderSchema

    // **Backend Validation**
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ message: 'Invalid order ID.' }); // 400 Bad Request
    }
    if (!orderStatus || !allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: 'Invalid order status provided.' }); // 400 Bad Request
    }


    // Find and update the order in MongoDB
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus: orderStatus, updatedAt: Date.now() }, // Update orderStatus and updatedAt
      { new: true, runValidators: true } // Options: new:true to return updated doc, runValidators to apply schema validations
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found.' }); // 404 Not Found
    }

    res.status(200).json({ message: 'Order status updated successfully!', order: updatedOrder }); // 200 OK - success, respond with updated order

  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(400).json({ message: 'Failed to update order status.', error: error.message }); // 400 Bad Request or validation error
  }
});


export default router;