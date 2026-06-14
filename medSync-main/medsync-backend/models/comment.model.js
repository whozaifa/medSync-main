// medsync-backend/models/comment.model.js
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CommunityPost', // Reference to the CommunityPost model (parent post)
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model (commenter)
    required: true
  },
  text: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200 // Limit comment text to 200 characters (adjust as needed)
  },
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

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;