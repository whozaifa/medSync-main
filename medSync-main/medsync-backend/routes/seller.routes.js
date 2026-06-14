// medsync-backend/routes/seller.routes.js
import express from 'express';
import mongoose from 'mongoose';
import User from '../models/user.model.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET sellers by state (Route 1) - NO CHANGE HERE
router.get('/by-state/:state', verifyToken, async (req, res) => { // Protected route
    try {
        const state = req.params.state;
        if (!state) {
            return res.status(400).json({ message: 'State parameter is required.' });
        }
        const sellers = await User.find({ userType: 'seller', state: state })
                                   .select('-password')
                                   .limit(50);
        res.status(200).json(sellers);
    } catch (error) {
        console.error('Error fetching sellers by state:', error);
        res.status(500).json({ message: 'Failed to fetch sellers.', error: error.message });
    }
});


// GET unique states where sellers are present (Route 2) - **MOVED OUTSIDE, NO NESTING**
router.get('/states', verifyToken, async (req, res) => { // Protected route
    try {
      const states = await User.distinct('state', { userType: 'seller' });
      res.status(200).json(states);
    } catch (error) {
      console.error('Error fetching unique seller states:', error);
      res.status(500).json({ message: 'Failed to fetch seller states.', error: error.message });
    }
});

// GET seller profile (for authenticated sellers)
router.get('/profile', verifyToken, async (req, res) => {
    try {
        const seller = await User.findById(req.userId).select('-password');
        if (!seller || seller.userType !== 'seller') {
            return res.status(404).json({ message: 'Seller profile not found.' });
        }
        res.status(200).json(seller);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch seller profile.' });
    }
});

export default router;