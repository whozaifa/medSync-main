import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCapsules } from '@fortawesome/free-solid-svg-icons';

const ChatbotHeader = ({ onClose }) => {
  return (
    <div className="bg-gradient-to-r from-blue-500 via-green-400 to-purple-500 dark:from-blue-900 dark:via-green-800 dark:to-purple-900 text-white p-4 flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/20">
          <FontAwesomeIcon icon={faCapsules} className="text-white text-lg drop-shadow" />
        </span>
        <h5 className="font-semibold text-lg bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent dark:from-blue-200 dark:via-green-200 dark:to-purple-200">MedSync Health Assistant</h5>
      </div>
      <button onClick={onClose} className="text-white hover:text-red-200 focus:outline-none rounded-full p-1 transition-colors duration-200 bg-white/10 hover:bg-red-500/40">
        <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M5.293 5.293a1 1 0 011.414 0L12 10.586l5.293-5.293a1 1 0 111.414 1.414L13.414 12l5.293 5.293a1 1 0 01-1.414 1.414L12 13.414l-5.293 5.293a1 1 0 01-1.414-1.414L10.586 12 5.293 6.707a1 1 0 010-1.414z" />
        </svg>
      </button>
    </div>
  );
};

export default ChatbotHeader;