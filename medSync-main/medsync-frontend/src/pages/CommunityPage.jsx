import React, { useState, useEffect } from 'react';
import CommunityFeed from '../components/CommunityFeed';
import api from '../utils/api';
import { toast } from 'react-toastify';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const CommunityPage = () => {
    const [posts, setPosts] = useState([]);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [postsError, setPostsError] = useState(null);
    const [newPostText, setNewPostText] = useState(''); // State for new post text input
    const [isPosting, setIsPosting] = useState(false);   // Loading state for post submission
    const [postError, setPostError] = useState(null); 
    const loggedInUserId = localStorage.getItem('userId'); // Get userId from localStorage directly

    const fetchCommunityPosts = async () => { 
        setLoadingPosts(true);
        setPostsError(null);
    
        try {
          const response = await api.get('/api/community/posts');
          setPosts(response.data);
          setLoadingPosts(false);
        } catch (error) {
          console.error('Error fetching community posts:', error.response ? error.response.data : error.message);
          setPostsError(error.response?.data?.message || 'Failed to load community posts.');
          setPosts([]); 
          setLoadingPosts(false);
        }
      };
    
    
    
      useEffect(() => {
        fetchCommunityPosts(); // Call fetchCommunityPosts on component mount - KEEP THIS
      }, []); 
    
    
      const handleCreatePost = async () => {
        setIsPosting(true);
        setPostError(null);
        const token = localStorage.getItem('authToken');
    
        if (!newPostText.trim()) {
          toast.error('Post content cannot be empty.');
          setIsPosting(false);
          return;
        }
    
        try {
          const response = await api.post('/api/community/posts', {
            text: newPostText,
          }, {
            headers: { Authorization: `Bearer ${token}` },
          });
    
          // console.log('Community post created successfully:', response.data);
          toast.success('Post created successfully!');
    
          setNewPostText('');
          setIsPosting(false);
    
          fetchCommunityPosts(); // <--- **Now 'fetchCommunityPosts()' is accessible here (in component scope)**
    
        } catch (error) {
          console.error('Error creating community post:', error.response ? error.response.data : error.message);
          setPostError(error.response?.data?.message || 'Failed to create post. Please try again.');
          setIsPosting(false);
        }
      };
    
      const handlePostInputChange = (e) => {
        setNewPostText(e.target.value);
      };
    


      return (
        <div className="container mx-auto px-2 sm:px-4 py-8 min-h-[80vh] flex flex-col items-center fade-in">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 text-center text-gray-900 dark:text-white tracking-tight font-urbanist">Community</h2>
          {/* Create New Post Section */}
          <div className="w-full max-w-2xl mb-10 p-6 sm:p-8 bg-white/80 dark:bg-gray-800/80 shadow-xl rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-md transition-all">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Share Something</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <textarea
                rows="3"
                placeholder="What's on your mind? Share your health tips or experiences..."
                className="flex-1 shadow-sm border rounded-md py-3 px-4 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 resize-none transition-all"
                value={newPostText}
                onChange={handlePostInputChange}
              />
              <button
                onClick={handleCreatePost}
                className={`flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105 active:opacity-90 ${isPosting ? 'opacity-75 cursor-wait' : ''}`}
                disabled={isPosting}
              >
                {isPosting ? (
                  <span className="animate-spin h-5 w-5 border-2 rounded-full border-t-blue-500 border-white"></span>
                ) : (
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                )}
                {isPosting ? 'Posting...' : 'Post'}
              </button>
            </div>
            {postError && <p className="text-red-500 text-xs italic mt-2">{postError}</p>}
          </div>
          {loadingPosts && <p className="text-gray-600 dark:text-gray-400 italic text-center">Loading community posts...</p>}
          {postsError && <p className="text-red-500 text-center">{postsError}</p>}
          {!loadingPosts && !postsError && (
            <CommunityFeed posts={posts} loggedInUserId={loggedInUserId} />
          )}
        </div>
      );
    };

export default CommunityPage;