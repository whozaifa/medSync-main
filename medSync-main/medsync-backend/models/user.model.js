import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    userType: {
        type: String,
        enum: ['user', 'seller'], // Restrict to 'user' or 'seller'
        default: 'user',
        required: true
    },
    name: { type: String, required: true, trim: true },
    dob: { type: Date, required: function() { return this.userType === 'user'; } }, // Required only for users
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'] // Basic email validation
    },
    address: { type: String, trim: true }, // Made optional
    contactNumber: {
        type: String,
        trim: true,
        match: [/^\d{10}$/, 'Contact number must be 10 digits'] // Basic 10-digit validation
    }, // Made optional
    password: { type: String, required: true },
    businessDetails: { type: String, trim: true, required: function() { return this.userType === 'seller'; } }, // Required only for sellers
    state: { type: String, trim: true, required: function() { return this.userType === 'seller'; } }, // Required only for sellers
    registrationDate: { type: Date, default: Date.now },
    // Add more fields as needed
}, {
    timestamps: true // Automatically adds createdAt and updatedAt timestamps
});

const User = mongoose.model('User', userSchema); // 'User' will be the collection name in MongoDB (pluralized to 'users')

export default User;