import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faComment, faPlus } from '@fortawesome/free-solid-svg-icons';
import api from '../utils/api';
import { toast } from 'react-toastify';

// Utility to transform likes into an array of user ID strings
const transformLikes = (likes) => {
  if (!likes) return [];
  return likes.map(like => (typeof like === 'object' && like._id ? like._id : like));
};

const CommunityPostCard = ({ post, loggedInUserId }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [localLikes, setLocalLikes] = useState(transformLikes(post.likes));
  const isLikedByUser = loggedInUserId && localLikes.includes(loggedInUserId);

  // Comments states
  // previewComments is assumed to be the initial preview (e.g. 2 comments)
  const [previewComments, setPreviewComments] = useState(post.comments);
  const [fullComments, setFullComments] = useState([]);
  const [areAllCommentsVisible, setAreAllCommentsVisible] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  // Use a state for the total comment count.
  // If your API provides a total count (like post.totalComments), use that; otherwise fallback to preview length.
  const [commentCount, setCommentCount] = useState(post.totalComments || post.comments.length);
  const [isCommentFormVisible, setIsCommentFormVisible] = useState(false);

  // Fade in the card on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Update likes if post.likes changes
  useEffect(() => {
    setLocalLikes(transformLikes(post.likes));
  }, [post.likes]);

  const handleLikeClick = async () => {
    if (!loggedInUserId) {
      toast.error('You must be logged in to like posts.');
      return;
    }
    setIsLiking(true);
    const token = localStorage.getItem('authToken');
    const likeAction = isLikedByUser ? 'unlike' : 'like';

    try {
      if (likeAction === 'like') {
        await api.post(`/api/community/posts/${post._id}/likes`);
        setLocalLikes(prev => [...prev, loggedInUserId]);
      } else {
        await api.delete(`/api/community/posts/${post._id}/likes?userId=${loggedInUserId}`);
        setLocalLikes(prev => prev.filter(id => id !== loggedInUserId));
      }
      // console.log(`Post ${likeAction}d successfully`);
    } catch (error) {
      console.error(
        `Error ${likeAction}ing post:`,
        error.response ? error.response.data : error.message
      );
      toast.error(`Failed to ${likeAction} post. Please try again.`);
    } finally {
      setIsLiking(false);
    }
  };

  const handleViewMoreCommentsClick = async () => {
    setLoadingComments(true);
    setAreAllCommentsVisible(true);
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.get(`/api/community/posts/${post._id}/comments`);
      setFullComments(response.data);
    } catch (error) {
      console.error('Error fetching full comments:', error);
      toast.error('Failed to load more comments. Please try again.');
    } finally {
      setLoadingComments(false);
    }
  };

  const handleViewLessCommentsClick = () => {
    setAreAllCommentsVisible(false);
    setFullComments([]);
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) {
      toast.error('Comment cannot be empty.');
      return;
    }
    setIsSubmittingComment(true);
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.post(`/api/community/posts/${post._id}/comments`, { text: commentText });
      const newComment = response.data;
      toast.success('Comment posted successfully!');
      setCommentText('');
      setCommentCount(prev => prev + 1);
      if (areAllCommentsVisible) {
        setFullComments(prev => [newComment, ...prev]);
      } else {
        setPreviewComments(prev => {
          const updated = [newComment, ...prev];
          return updated.slice(0, 2);
        });
      }
      setIsCommentFormVisible(false);
    } catch (error) {
      console.error(
        'Error posting comment:',
        error.response ? error.response.data : error.message
      );
      toast.error('Failed to post comment. Please try again.');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  // Updated delete handler: removes comment from both preview and full lists
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }
    try {
      const token = localStorage.getItem('authToken');
      await api.delete(`/api/community/comments/${commentId}`);
      setCommentCount(prev => prev - 1);
      setPreviewComments(prev => prev.filter(comment => comment._id !== commentId));
      setFullComments(prev => prev.filter(comment => comment._id !== commentId));
    } catch (error) {
      console.error(
        'Error deleting comment:',
        error.response ? error.response.data : error.message
      );
      toast.error('Failed to delete comment. Please try again.');
    }
  };

  // Render a comment with delete option. The condition checks both comment.user and comment.userId.
  const renderComment = (comment) => {
    const isOwner =
      loggedInUserId &&
      (
        (comment.user && String(comment.user._id) === String(loggedInUserId)) ||
        (comment.userId && String(comment.userId._id) === String(loggedInUserId))
      );
    return (
      <div
        key={comment._id}
        className="mb-2 p-2 bg-gray-100 dark:bg-gray-700 rounded-md flex justify-between items-start"
      >
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {comment.user?.name || comment.userId?.name || 'Unknown Commenter'}
          </p>
          <p className="text-gray-700 dark:text-gray-300 text-xs">
            {comment.text}
          </p>
        </div>
        {isOwner && (
          <button
            onClick={() => handleDeleteComment(comment._id)}
            className="ml-2 text-red-500 text-xs"
          >
            Delete
          </button>
        )}
      </div>
    );
  };

  return (
    <div
      className={`bg-white/90 dark:bg-gray-800/90 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-shadow duration-300 fade-in-card overflow-hidden`}
    >
      {/* Post Header */}
      <div className="px-5 py-4 flex items-start gap-3">
        <div className="flex-shrink-0">
          <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-blue-500 dark:bg-blue-700">
            <span className="text-xl font-bold text-white font-urbanist">
              {post.userId?.name?.charAt(0).toUpperCase() || '?'}
            </span>
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-base font-semibold text-gray-900 dark:text-white font-urbanist truncate max-w-[120px] sm:max-w-[180px]" title={post.userId?.name}>{post.userId?.name || 'Unknown User'}</p>
            <span className="text-xs text-gray-400 dark:text-gray-500">{new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString()}</span>
          </div>
          <p className="text-gray-800 dark:text-gray-200 mt-2 break-words text-sm sm:text-base leading-relaxed">{post.text}</p>
        </div>
      </div>
      {/* Like and View Post Section */}
      <div className="px-5 py-2 bg-gray-50 dark:bg-gray-900 flex justify-between items-center border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <button
            onClick={handleLikeClick}
            className={`focus:outline-none transition-colors duration-200 rounded-full p-2 text-lg ${isLikedByUser ? 'text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 bg-red-50 dark:bg-red-900/30' : 'text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30'}`}
            aria-label="Like"
            disabled={isLiking}
          >
            <FontAwesomeIcon icon={faHeart} className="h-5 w-5" />
          </button>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {localLikes.length} Likes
          </span>
        </div>
      </div>
      {/* Comments Section */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <FontAwesomeIcon icon={faComment} className="h-4 w-4 text-gray-500 dark:text-gray-400 mr-2" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {commentCount} Comments
            </span>
          </div>
          <button
            onClick={() => setIsCommentFormVisible(prev => !prev)}
            className="focus:outline-none rounded-full p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
            aria-label="Add comment"
          >
            <FontAwesomeIcon icon={faPlus} className="h-5 w-5 text-blue-500" />
          </button>
        </div>
        {/* Display Comments */}
        <div className="max-h-32 overflow-y-auto pr-1 custom-scrollbar mb-2">
          {areAllCommentsVisible ? (
            loadingComments ? (
              <p className="text-gray-600 dark:text-gray-400 text-xs italic mt-2">Loading comments...</p>
            ) : (
              fullComments.map(comment => renderComment(comment))
            )
          ) : (
            previewComments.map(comment => renderComment(comment))
          )}
        </div>
        {/* View More / Less */}
        {!areAllCommentsVisible && commentCount > previewComments.length && (
          <button
            onClick={handleViewMoreCommentsClick}
            className="mt-1 text-blue-500 hover:text-blue-700 text-xs font-semibold block w-full text-center focus:outline-none"
            disabled={loadingComments}
          >
            View More Comments ({commentCount - previewComments.length} more)
          </button>
        )}
        {areAllCommentsVisible && commentCount > previewComments.length && (
          <button
            onClick={handleViewLessCommentsClick}
            className="mt-1 text-blue-500 hover:text-blue-700 text-xs font-semibold block w-full text-center focus:outline-none"
            disabled={loadingComments}
          >
            View Less Comments
          </button>
        )}
        {/* Comment Input Form */}
        {isCommentFormVisible && (
          <form onSubmit={handleCommentSubmit} className="mt-3 flex flex-col sm:flex-row gap-2">
            <textarea
              rows="2"
              placeholder="Write a comment..."
              className="shadow-sm border rounded-md flex-1 py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 resize-none"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button
              type="submit"
              className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${isSubmittingComment ? 'opacity-50 cursor-wait' : ''}`}
              disabled={isSubmittingComment}
            >
              {isSubmittingComment ? 'Posting...' : 'Comment'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CommunityPostCard;
