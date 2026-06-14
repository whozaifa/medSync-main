// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import User from './models/user.model.js';
import authRoutes from './routes/auth.routes.js';
import medicationReminderRoutes from './routes/medicationReminder.routes.js';
import userRoutes from './routes/user.routes.js'; // Import user routes
import medicationRoutes from './routes/medication.routes.js'; 
import sellerRoutes from './routes/seller.routes.js'; 
import orderRoutes from './routes/order.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import nutritionRoutes from './routes/nutrition.routes.js';
import foodLogRoutes from './routes/foodLog.routes.js';
import communityRoutes from './routes/community.routes.js'; 
import hospitalRoutes from './routes/hospital.routes.js';
import healthbotRoutes from './routes/healthbot.routes.js';
import { verifyToken } from './middleware/authMiddleware.js';


dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = [
    'https://med-sync-mu.vercel.app',
    'http://localhost:5173'
  ];
  
  app.use(cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn("CORS blocked origin:", origin);
        callback(null, false); // Don't throw an error, just deny
      }
    },
    credentials: true,
  }));
  
app.use(express.json());
app.use(cookieParser());

const uri = process.env.MONGODB_URI;

if (!uri) {
    console.error("MongoDB URI is not defined in .env file.");
    process.exit(1);
}

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB database connection established successfully'))
.catch(err => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
});


// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/medication-reminders', medicationReminderRoutes);
app.use('/api/user', userRoutes); // Use user routes, protected by verifyToken
app.use('/api/medications', medicationRoutes);
app.use('/api/sellers', sellerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/nutrition', nutritionRoutes); 
app.use('/api/food-log', foodLogRoutes); 
app.use('/api/community', communityRoutes);
app.use('/api/hospital-locator', hospitalRoutes); 
app.use('/api/healthbot', healthbotRoutes); 

app.get('/', (req, res) => {
    res.send('MedSync Backend is running!');
});


app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});