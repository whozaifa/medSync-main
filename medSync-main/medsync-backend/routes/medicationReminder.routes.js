// medsync-backend/routes/medicationReminder.routes.js
import express from 'express';
import mongoose from 'mongoose';
import MedicationReminder from '../models/medicationReminder.model.js'; // Import MedicationReminder model
import { verifyToken } from '../middleware/authMiddleware.js'; // We'll create this middleware in the next step

const router = express.Router();

// Middleware to verify token - apply to all reminder routes to protect them
router.use(verifyToken); // Ensure user is authenticated for all reminder operations

// GET all medication reminders for a user
router.get('/', async (req, res) => {
    try {
        const userId = req.userId; // User ID is attached to the request object by verifyToken middleware
        const reminders = await MedicationReminder.find({ userId }).sort({ time: 1 }); // Fetch reminders for the logged-in user, sorted by time
        res.status(200).json(reminders);
    } catch (error) {
        console.error('Error fetching medication reminders:', error);
        res.status(500).json({ message: 'Failed to fetch medication reminders.', error: error.message });
    }
});

// POST a new medication reminder
router.post('/', async (req, res) => {
    try {
        const userId = req.userId; // User ID from verifyToken middleware
        const { medication, dosage, time, notes } = req.body;

        const newReminder = new MedicationReminder({
            userId,
            medication,
            dosage,
            time,
            notes,
        });

        const savedReminder = await newReminder.save();
        res.status(201).json(savedReminder); // Respond with the saved reminder object

    } catch (error) {
        console.error('Error creating medication reminder:', error);
        res.status(400).json({ message: 'Failed to create medication reminder.', error: error.message }); // 400 for bad request
    }
});

// GET a specific medication reminder by ID
router.get('/:reminderId', async (req, res) => {
    try {
        const reminderId = req.params.reminderId;
        if (!mongoose.Types.ObjectId.isValid(reminderId)) { // Validate reminderId is a valid ObjectId
            return res.status(400).json({ message: 'Invalid reminder ID.' });
        }
        const reminder = await MedicationReminder.findById(reminderId);
        if (!reminder) {
            return res.status(404).json({ message: 'Medication reminder not found.' });
        }
        // Optionally, verify if the reminder belongs to the logged-in user (for security)
        if (reminder.userId.toString() !== req.userId) {
            return res.status(403).json({ message: 'Unauthorized to access this reminder.' }); // 403 Forbidden
        }
        res.status(200).json(reminder);
    } catch (error) {
        console.error('Error fetching medication reminder by ID:', error);
        res.status(500).json({ message: 'Failed to fetch medication reminder.', error: error.message });
    }
});


// PUT (update) a medication reminder
router.put('/:reminderId', async (req, res) => {
    try {
        const reminderId = req.params.reminderId;
        if (!mongoose.Types.ObjectId.isValid(reminderId)) {
            return res.status(400).json({ message: 'Invalid reminder ID.' });
        }
        const { medication, dosage, time, notes } = req.body;

        const updatedReminder = await MedicationReminder.findByIdAndUpdate(
            reminderId,
            { medication, dosage, time, notes, updatedAt: Date.now() }, // Update fields and updatedAt
            { new: true, runValidators: true } // Options: new:true to return updated doc, runValidators to apply schema validations
        );

        if (!updatedReminder) {
            return res.status(404).json({ message: 'Medication reminder not found.' });
        }
        // Optionally, verify ownership before update
        if (updatedReminder.userId.toString() !== req.userId) {
            return res.status(403).json({ message: 'Unauthorized to update this reminder.' });
        }

        res.status(200).json(updatedReminder); // Respond with the updated reminder

    } catch (error) {
        console.error('Error updating medication reminder:', error);
        res.status(400).json({ message: 'Failed to update medication reminder.', error: error.message }); // 400 for bad request or validation errors
    }
});

// DELETE a medication reminder
router.delete('/:reminderId', async (req, res) => {
    try {
        const reminderId = req.params.reminderId;
        if (!mongoose.Types.ObjectId.isValid(reminderId)) {
            return res.status(400).json({ message: 'Invalid reminder ID.' });
        }

        const reminderToDelete = await MedicationReminder.findById(reminderId);
        if (!reminderToDelete) {
            return res.status(404).json({ message: 'Medication reminder not found.' });
        }
        // Verify ownership before deletion
        if (reminderToDelete.userId.toString() !== req.userId) {
            return res.status(403).json({ message: 'Unauthorized to delete this reminder.' });
        }


        await MedicationReminder.findByIdAndDelete(reminderId);
        res.status(200).json({ message: 'Medication reminder deleted successfully.' });

    } catch (error) {
        console.error('Error deleting medication reminder:', error);
        res.status(500).json({ message: 'Failed to delete medication reminder.', error: error.message });
    }
});


export default router;