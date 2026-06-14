import React, { useRef, useState } from 'react';
import ChatbotHeader from './ChatbotHeader';
import ConversationArea from './ConversationArea';
import ChatInput from './ChatInput';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const ChatbotWindow = ({ onClose }) => {
    
  const windowRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 384, height: 400 }); // Initial dimensions
  const [messages, setMessages] = useState([]); // State to store chat messages - initialize as empty array
  const [isSendingMessage, setIsSendingMessage] = useState(false); // Loading state for message sending

  const handleMouseDown = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = windowRef.current.offsetWidth;
    const startHeight = windowRef.current.offsetHeight;

    const onMouseMove = (e) => {
      const newWidth = Math.max(startWidth + e.clientX - startX, 300); // Enforce a minimum width of 300px
      const newHeight = Math.max(startHeight + e.clientY - startY, 400); // Enforce a minimum height of 400px
      setDimensions({ width: newWidth, height: newHeight });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const handleSendMessage = async (queryText) => {
    setIsSendingMessage(true); 

    // Add user message to conversation area immediately (optimistic update)
    setMessages(prevMessages => [...prevMessages, { sender: 'user', text: queryText }]);

    try {
      const response = await api.post('/api/healthbot/query', {
        query: queryText, // Send user query text in request body
      });

      const botResponseText = response.data.response; // Extract chatbot response text

      // Add chatbot response to conversation area
      setMessages(prevMessages => [...prevMessages, { sender: 'bot', text: botResponseText }]);
      setIsSendingMessage(false); 

    } catch (error) {
      console.error('Error sending query to Healthbot API:', error);
      setIsSendingMessage(false);
      toast.error('Failed to get response from Healthbot. Please try again.');
      // Optionally, add an error message to the conversation area UI as well (more advanced error handling)
    }
  };


  return (
    <motion.div
      ref={windowRef}
      initial={{ opacity: 0, scale: 0.95, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white/90 dark:bg-gray-900/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden resize-both border-2 border-blue-200 dark:border-blue-900 backdrop-blur-lg relative"
      style={{ 
        width: dimensions.width, 
        height: dimensions.height,
        minWidth: '300px', 
        minHeight: '400px', 
        maxWidth: '90vw', 
        maxHeight: '90vh',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
      }}
    >
      <ChatbotHeader onClose={onClose} />

<div className="flex-grow overflow-y-auto p-4">
  <ConversationArea messages={messages} /> {/* Pass 'messages' state as prop to ConversationArea */}
</div>

<div className="p-4 border-t dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md">
  <ChatInput onSendMessage={handleSendMessage} isSending={isSendingMessage} />  {/* Pass 'onSendMessage' callback and 'isSending' state as props to ChatInput */}
</div>

{/* Custom Resize Handle now positioned at the top left */}
<div 
  onMouseDown={handleMouseDown}
  className="absolute top-0 left-0 h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded-tl-lg cursor-nwse-resize overflow-hidden"
  style={{ marginTop: '-4px', marginLeft: '-4px' }}
>
  <div className="h-full w-full bg-gray-300 dark:bg-gray-600 transform rotate-45 origin-top-left"></div>
</div>
</motion.div>
);
};

export default ChatbotWindow;