// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 text-center py-8 relative mt-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700 dark:text-gray-300 font-medium mb-3">© {new Date().getFullYear()} MedSync. All rights reserved.</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 flex justify-center items-center">
            <span className="typewriter bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">❤️ Made with love by Shubham</span>
          </p>
        </div>
      </div>
      <style>{`
        .typewriter {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid #3b82f6;
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          width: 0;
          /* 
            The typing animation will expand the width from 0 to 25ch (25 characters).
            Adjust the '25ch' value if your sentence length changes.
          */
          animation: typing 3s steps(32, end) forwards, removeCaret 0.1s 3s forwards;
        }
        @keyframes typing {
          from { width: 0; }
          to { width: 30ch; }
        }
        @keyframes removeCaret {
          from { border-right-color: #3b82f6; }
          to { border-right-color: transparent; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
