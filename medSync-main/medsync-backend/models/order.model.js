// medsync-backend/models/order.model.js
import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to the User who placed the order
        required: true
    },
    sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to the Seller who will fulfill the order
        required: true
    },
    orderItems: [{ // Array of ordered items
        medication: { type: mongoose.Schema.Types.Mixed, required: true }, // Store medication details (consider a more specific schema if needed)
        quantity: { type: Number, required: true, min: 1 }
    }],
    deliveryAddress: { // Delivery address details
        name: { type: String, required: true },
        contactNumber: { type: String, required: true },
        streetAddress: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        postalCode: { type: String, required: true }
    },
    orderDate: { type: Date, default: Date.now },
    totalAmount: { type: Number, required: true, min: 0 }, // Total order amount
    orderStatus: { // Order status tracking
        type: String,
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], // Example statuses
        default: 'Pending'
    },
    paymentMethod: { // For now, only Cash on Delivery
        type: String,
        default: 'Cash on Delivery'
    },
    // Add other relevant order details here (e.g., shipping cost, tax, etc.)

}, {
    timestamps: true // Adds createdAt and updatedAt timestamps
});

const Order = mongoose.model('Order', orderSchema);

export default Order;