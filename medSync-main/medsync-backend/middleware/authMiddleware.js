// medsync-backend/middleware/authMiddleware.js
import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    // Prefer token from cookies, fallback to Authorization header
    const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' }); // 401 Unauthorized
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY); // Verify token
        req.userId = decoded.userId; // Attach userId to the request object
        req.userType = decoded.userType; // Attach userType to the request object (optional, if needed)
        next(); // Proceed to the next middleware or route handler

    } catch (error) {
        console.error('Token verification failed:', error);
        res.status(400).json({ message: 'Invalid token.' }); // 400 Bad Request for invalid token
    }
};