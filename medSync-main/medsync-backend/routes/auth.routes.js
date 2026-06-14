// medsync-backend/routes/auth.routes.js
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js'; // Import User model

const router = express.Router();

// User Registration
router.post('/register/user', async (req, res) => {
    try {
        const { name, dob, email, password } = req.body;

        // Check if user with email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email is already registered.' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10); // 10 salt rounds

        // Create new user
        const newUser = new User({
            userType: 'user',
            name,
            dob,
            email,
            password: hashedPassword,
        });

        // Save user to database
        await newUser.save();

        // Generate JWT token
        const token = jwt.sign({ userId: newUser._id, userType: newUser.userType }, process.env.JWT_SECRET_KEY, { expiresIn: '1 day' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        res.status(201).json({
            message: 'User registered successfully!',
            userId: newUser._id,
            userType: newUser.userType
        });

    } catch (error) {
        console.error('Error during user registration:', error);
        res.status(500).json({ message: 'Registration failed.', error: error.message });
    }
});

// Seller Registration
router.post('/register/seller', async (req, res) => {
    try {
        const { name, state, businessDetails, email, password } = req.body;

        // Check if seller with email already exists
        const existingSeller = await User.findOne({ email, userType: 'seller' }); // Check for sellers with the same email
        if (existingSeller) {
            return res.status(400).json({ message: 'Email is already registered as a seller.' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new seller
        const newSeller = new User({ // Using User model, differentiated by userType
            userType: 'seller',
            name,
            state,
            businessDetails,
            email,
            password: hashedPassword,
        });

        // Save seller to database
        await newSeller.save();

        // Generate JWT token
        const token = jwt.sign({ userId: newSeller._id, userType: newSeller.userType }, process.env.JWT_SECRET_KEY, { expiresIn: '1 day' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        res.status(201).json({
            message: 'Seller registered successfully!',
            userId: newSeller._id,
            userType: newSeller.userType
        });

    } catch (error) {
        console.error('Error during seller registration:', error);
        res.status(500).json({ message: 'Seller registration failed.', error: error.message });
    }
});

// ... (import statements and registration routes from previous step) ...

// User Login
router.post('/login/user', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email, userType: 'user' });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password.' }); // Authentication failed
        }

        // Compare password with hashed password
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ message: 'Invalid email or password.' }); // Authentication failed
        }

        // Generate JWT token
        const token = jwt.sign({ userId: user._id, userType: user.userType }, process.env.JWT_SECRET_KEY, { expiresIn: '1 day' }); // Token expires in 1 hour

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        res.status(200).json({ message: 'User logged in successfully!', userId: user._id, userType: user.userType });

    } catch (error) {
        console.error('Error during user login:', error);
        res.status(500).json({ message: 'Login failed.', error: error.message });
    }
});


// Seller Login
router.post('/login/seller', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find seller by email and userType
        const seller = await User.findOne({ email, userType: 'seller' });
        if (!seller) {
            return res.status(401).json({ message: 'Invalid email or password.' }); // Authentication failed
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(password, seller.password);
        if (!passwordMatch) {
            return res.status(401).json({ message: 'Invalid email or password.' }); // Authentication failed
        }

        // Generate JWT token
        const token = jwt.sign({ userId: seller._id, userType: seller.userType }, process.env.JWT_SECRET_KEY, { expiresIn: '1 day' }); // Token expires in 1 hour

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        res.status(200).json({ message: 'Seller logged in successfully!', userId: seller._id, userType: seller.userType });

    } catch (error) {
        console.error('Error during seller login:', error);
        res.status(500).json({ message: 'Seller login failed.', error: error.message });
    }
});

// Logout endpoint to clear the cookie
router.post('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: true,
        sameSite: 'None',
    });
    res.status(200).json({ message: 'Logged out successfully.' });
});

// Test cookie endpoint for debugging cross-origin cookie issues
router.get('/test-cookie', (req, res) => {
    res.cookie('testcookie', 'testvalue', {
        httpOnly: true,
        secure: true,
        sameSite: 'None',
    });
    res.json({ message: 'Test cookie set' });
});

export default router;