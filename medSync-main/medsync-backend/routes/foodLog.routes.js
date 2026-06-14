// medsync-backend/routes/foodLog.routes.js
import express from 'express';
import mongoose from 'mongoose';
import FoodLogEntry from '../models/foodLogEntry.model.js'; // Import FoodLogEntry model
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Middleware to verify token - protect food log routes
router.use(verifyToken);

// POST endpoint to add a food item to the user's daily food log
router.post('/', async (req, res) => {
  try {
    const userId = req.userId; // User ID from verifyToken middleware
    const { foodItem, quantity } = req.body; // Expecting foodItem object and quantity from request body

    if (!foodItem || !foodItem.name || !quantity) {
      return res.status(400).json({ message: 'Food item details and quantity are required.' }); // 400 Bad Request
    }

    const newFoodLogEntry = new FoodLogEntry({
      userId,
      foodItem: { // Embed basic food item info
        name: foodItem.name,
        category: foodItem.category,
        calories: foodItem.calories,
      },
      quantity,
    });

    const savedLogEntry = await newFoodLogEntry.save();
    res.status(201).json(savedLogEntry); // 201 Created - Respond with the saved log entry

  } catch (error) {
    console.error('Error adding food to log:', error);
    res.status(400).json({ message: 'Failed to add food to log.', error: error.message }); // 400 Bad Request
  }
});


// GET endpoint to fetch the user's daily food log for today
router.get('/daily-log', async (req, res) => {
  try {
    const userId = req.userId;
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1); // Start of tomorrow

    const dailyFoodLog = await FoodLogEntry.find({
      userId: userId,
      logDate: { $gte: today, $lt: tomorrow } // Query for log entries within today's date range
    }).sort({ logDate: -1 }); // Sort by logDate descending (newest first)

    res.status(200).json(dailyFoodLog); // 200 OK - Respond with daily food log entries

  } catch (error) {
    console.error('Error fetching daily food log:', error);
    res.status(500).json({ message: 'Failed to fetch daily food log.', error: error.message });
  }
});


// GET endpoint to fetch the user's weekly calorie data (last 7 days)
router.get('/weekly-calories', async (req, res) => {
  try {
    const userId = req.userId;
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 7); // 7 days ago

    const weeklyLogEntries = await FoodLogEntry.find({
      userId: userId,
      logDate: { $gte: sevenDaysAgo, $lt: today } // Query for log entries within the last 7 days
    });

    // Aggregate daily calorie totals
    const dailyCalories = {}; // Object to store daily calorie totals
    weeklyLogEntries.forEach(entry => {
      const logDate = entry.logDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); // Format date for grouping
      const calories = entry.foodItem.calories * entry.quantity;
      dailyCalories[logDate] = (dailyCalories[logDate] || 0) + calories; // Sum calories for each day
    });

    // Format data for recharts (array of { date: '...', calories: ... })
    const weeklyCalorieData = Object.entries(dailyCalories).map(([date, calories]) => ({
      date: date,
      calories: calories,
    }));


    res.status(200).json(weeklyCalorieData); // 200 OK - Respond with weekly calorie data

  } catch (error) {
    console.error('Error fetching weekly calorie data:', error);
    res.status(500).json({ message: 'Failed to fetch weekly calorie data.', error: error.message });
  }
});


// DELETE endpoint to remove a food log entry by ID
router.delete('/:logEntryId', verifyToken, async (req, res) => { // Protected endpoint
  try {
    const logEntryId = req.params.logEntryId;
    if (!mongoose.Types.ObjectId.isValid(logEntryId)) {
      return res.status(400).json({ message: 'Invalid log entry ID.' }); // 400 Bad Request
    }

    const deletedLogEntry = await FoodLogEntry.findByIdAndDelete(logEntryId);

    if (!deletedLogEntry) {
      return res.status(404).json({ message: 'Food log entry not found.' }); // 404 Not Found
    }

    res.status(200).json({ message: 'Food log entry deleted successfully.', deletedLogEntryId: deletedLogEntry._id }); // 200 OK - Success

  } catch (error) {
    console.error('Error deleting food log entry:', error);
    res.status(500).json({ message: 'Failed to delete food log entry.', error: error.message });
  }
});


export default router;