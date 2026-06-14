// medsync-backend/routes/user.routes.js
import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js'; // Import verifyToken middleware
import User from '../models/user.model.js'; // Import User model

const router = express.Router();

// Middleware to verify token - protect user profile route
router.use(verifyToken);

// GET user profile
router.get('/profile', async (req, res) => {
    try {
        const userId = req.userId; // User ID from verifyToken middleware

        const user = await User.findById(userId).select('-password'); // Fetch user by ID, exclude password for security
        if (!user) {
            return res.status(404).json({ message: 'User profile not found.' });
        }

        res.status(200).json(user); // Respond with user profile data (excluding password)

    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ message: 'Failed to fetch user profile.', error: error.message });
    }
});

export default router;