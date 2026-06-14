// medsync-backend/models/medicationReminder.model.js
import mongoose from 'mongoose';

const medicationReminderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to the User model
        required: true
    },
    medication: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    time: { type: String, required: true }, // You might want to use a more specific type like Date or String in HH:mm format and handle timezones appropriately in a real app
    notes: { type: String, trim: true }, // Optional notes for the reminder
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
}, {
    timestamps: true // Automatically manage createdAt and updatedAt
});

const MedicationReminder = mongoose.model('MedicationReminder', medicationReminderSchema);

export default MedicationReminder;