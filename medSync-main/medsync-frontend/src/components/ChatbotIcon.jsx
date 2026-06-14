import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCommentDots } from '@fortawesome/free-solid-svg-icons'; // Import chat bubble icon

const ChatbotIcon = ({ isOpen, onToggle }) => {
  return (
    <button
      onClick={onToggle} // Toggle chatbot visibility on icon click
      className="w-14 h-14 bg-blue-500 dark:bg-blue-700 text-white rounded-full shadow-lg hover:bg-blue-600 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300" // Tailwind CSS for icon button styling and animation
      aria-label={isOpen ? 'Close Healthbot' : 'Open Healthbot'} // Accessibility label
    >
      <FontAwesomeIcon icon={faCommentDots} size="lg" /> {/* Chat bubble icon */}
    </button>
  );
};

export default ChatbotIcon;