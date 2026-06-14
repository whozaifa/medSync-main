import React from 'react';
import CommunityPostCard from './CommunityPostCard';

// Receive loggedInUserId prop
const CommunityFeed = ({ posts, loggedInUserId }) => { // <--- Receive loggedInUserId prop

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full fade-in">
      {posts.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400 italic text-center col-span-full">No posts in the community yet. Be the first to post!</p>
      ) : (
        posts.map(post => (
          <div key={post._id} className="mb-0">
            <CommunityPostCard 
              post={post} 
              loggedInUserId={loggedInUserId} // <--- **Pass loggedInUserId prop to CommunityPostCard**
            />
          </div>
        ))
      )}
    </div>
  );
};

export default CommunityFeed;