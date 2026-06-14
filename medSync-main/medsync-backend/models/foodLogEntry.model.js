// medsync-backend/models/foodLogEntry.model.js
import mongoose from 'mongoose';

const foodLogEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model
    required: true
  },
  foodItem: { // Store basic food item info within the log entry for simplicity (denormalization)
    name: { type: String, required: true },
    category: { type: String },
    calories: { type: Number },
    // You can store other relevant nutrition info here if needed for easy access in food log queries
  },
  quantity: {
    type: Number,
    required: true,
    min: 1, // Minimum quantity is 1 serving
    default: 1
  },
  logDate: {
    type: Date,
    default: Date.now, // Default to current date and time when logged
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, {
  timestamps: true // Automatically manage createdAt and updatedAt
});

const FoodLogEntry = mongoose.model('FoodLogEntry', foodLogEntrySchema);

export default FoodLogEntry;