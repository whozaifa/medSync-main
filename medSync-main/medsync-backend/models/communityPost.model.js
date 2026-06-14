// medsync-backend/models/communityPost.model.js
import mongoose from 'mongoose';

const communityPostSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model (poster)
    required: true
  },
  text: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500 // Limit post text to 500 characters (adjust as needed)
  },
  imageUrl: { // **NEW FIELD: Image URL for uploaded images (Cloudinary)**
    type: String,
    trim: true,
    default: null // Default to null if no image uploaded
  },
  likes: [{ // **NEW FIELD: Array of user IDs who liked the post**
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // Reference to the User model (users who liked)
  }],
  comments: [{ // **NEW FIELD: Array of comment IDs (references to Comment model)**
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment' // Reference to the Comment model (comments on this post)
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
}, {
  timestamps: true // Automatically manage createdAt and updatedAt
});

const CommunityPost = mongoose.model('CommunityPost', communityPostSchema);

export default CommunityPost;