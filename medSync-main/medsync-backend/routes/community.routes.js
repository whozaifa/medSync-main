// medsync-backend/routes/community.routes.js
import express from 'express';
import mongoose from 'mongoose';
import CommunityPost from '../models/communityPost.model.js';
import Comment from '../models/comment.model.js'; // Import Comment model
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET endpoint to fetch all community posts with preview comments and total comment count
router.get('/posts', async (req, res) => {
  try {
    const posts = await CommunityPost.aggregate([
      // Sort posts by newest first and limit to 50 posts
      { $sort: { createdAt: -1 } },
      { $limit: 50 },
      // Lookup poster information from the users collection
      {
        $lookup: {
          from: 'users', // adjust if your collection name is different
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      // Lookup likes data (populate liked users)
      {
        $lookup: {
          from: 'users',
          localField: 'likes',
          foreignField: '_id',
          as: 'likes'
        }
      },
      // Lookup preview comments (limit to the 2 most recent comments)
      {
        $lookup: {
          from: 'comments',
          let: { postId: '$_id' },
          pipeline: [
            { $match: { $expr: { $eq: ['$postId', '$$postId'] } } },
            { $sort: { createdAt: -1 } },
            { $limit: 2 },
            // Populate each comment's user data
            {
              $lookup: {
                from: 'users',
                localField: 'userId',
                foreignField: '_id',
                as: 'user'
              }
            },
            { $unwind: '$user' },
            {
              $project: {
                _id: 1,
                text: 1,
                createdAt: 1,
                'user._id': 1,
                'user.name': 1
              }
            }
          ],
          as: 'previewComments'
        }
      },
      // Add a totalComments field based on the size of the stored comments array
      {
        $addFields: {
          totalComments: { $size: '$comments' }
        }
      },
      // Optionally remove the raw comments array from the output
      {
        $project: {
          comments: 0
        }
      }
    ]);

    // Reformat each post so that the poster data is in "userId" and previewComments are in "comments"
    const formattedPosts = posts.map(post => ({
      ...post,
      userId: post.user,
      comments: post.previewComments
    }));

    res.status(200).json(formattedPosts);
  } catch (error) {
    console.error('Error fetching community posts:', error);
    res.status(500).json({ message: 'Failed to fetch community posts.', error: error.message });
  }
});

// POST endpoint to create a new community post
router.post('/posts', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const { text, imageUrl } = req.body;

    if (!text) {
      return res.status(400).json({ message: 'Post text content is required.' });
    }

    const newPost = new CommunityPost({
      userId,
      text,
      imageUrl: imageUrl || null
    });

    const savedPost = await newPost.save();
    const populatedPost = await CommunityPost.findById(savedPost._id).populate('userId', 'name');

    res.status(201).json(populatedPost);
  } catch (error) {
    console.error('Error creating community post:', error);
    res.status(400).json({ message: 'Failed to create community post.', error: error.message });
  }
});

// POST endpoint to create a new comment on a post
router.post('/posts/:postId/comments', verifyToken, async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.userId;
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: 'Comment text content is required.' });
    }
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const newComment = new Comment({
      postId,
      userId,
      text
    });

    const savedComment = await newComment.save();

    // Add comment ID to the post's comments array
    const post = await CommunityPost.findByIdAndUpdate(
      postId,
      { $push: { comments: savedComment._id } },
      { new: true }
    );

    if (!post) {
      return res.status(404).json({ message: 'Post not found to add comment.' });
    }

    res.status(201).json(savedComment);
  } catch (error) {
    console.error('Error creating comment:', error);
    res.status(400).json({ message: 'Failed to create comment.', error: error.message });
  }
});

// GET endpoint to fetch all comments for a specific post (full list)
router.get('/posts/:postId/comments', async (req, res) => {
  try {
    const postId = req.params.postId;
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const comments = await Comment.find({ postId })
      .populate('userId', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    console.error('Error fetching comments for post:', error);
    res.status(500).json({ message: 'Failed to fetch comments for post.', error: error.message });
  }
});

// DELETE endpoint to delete a comment (only comment owner or admin allowed)
router.delete('/comments/:commentId', verifyToken, async (req, res) => {
  try {
    const commentId = req.params.commentId;
    const userId = req.userId;
    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({ message: 'Invalid comment ID.' });
    }

    const commentToDelete = await Comment.findById(commentId);
    if (!commentToDelete) {
      return res.status(404).json({ message: 'Comment not found.' });
    }

    // Basic authorization: only allow comment owner to delete
    if (commentToDelete.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Unauthorized to delete this comment.' });
    }

    await Comment.findByIdAndDelete(commentId);

    // Remove comment reference from the post
    await CommunityPost.findByIdAndUpdate(commentToDelete.postId, {
      $pull: { comments: commentId }
    });

    res.status(200).json({ message: 'Comment deleted successfully.', deletedCommentId: commentId });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({ message: 'Failed to delete comment.', error: error.message });
  }
});

// POST endpoint to like a community post
router.post('/posts/:postId/likes', verifyToken, async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.userId;
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const post = await CommunityPost.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    // Prevent duplicate likes
    if (post.likes.includes(userId)) {
      return res.status(400).json({ message: 'You have already liked this post.' });
    }

    post.likes.push(userId);
    await post.save();

    res.status(200).json({ message: 'Post liked successfully.' });
  } catch (error) {
    console.error('Error liking post:', error);
    res.status(400).json({ message: 'Failed to like post.', error: error.message });
  }
});

// DELETE endpoint to unlike a community post
router.delete('/posts/:postId/likes', verifyToken, async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.userId;
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const post = await CommunityPost.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    if (!post.likes.includes(userId)) {
      return res.status(400).json({ message: 'You have not liked this post yet.' });
    }

    post.likes.pull(userId);
    await post.save();

    res.status(200).json({ message: 'Post unliked successfully.' });
  } catch (error) {
    console.error('Error unliking post:', error);
    res.status(400).json({ message: 'Failed to unlike post.', error: error.message });
  }
});

// GET endpoint to fetch likes count and list of liked users for a post (optional)
router.get('/posts/:postId/likes', async (req, res) => {
  try {
    const postId = req.params.postId;
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const post = await CommunityPost.findById(postId).populate('likes', 'name');
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    res.status(200).json({ likesCount: post.likes.length, likedUsers: post.likes });
  } catch (error) {
    console.error('Error fetching likes for post:', error);
    res.status(500).json({ message: 'Failed to fetch likes for post.', error: error.message });
  }
});

export default router;
