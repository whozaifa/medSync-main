import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ChatInput = ({ onSendMessage }) => { // Receive onSendMessage callback prop
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false); // Loading state for "Send" button

  const handleInputChange = (event) => {
    setInputText(event.target.value);
  };

  const handleSendClick = async () => { // Make handleSendClick async
    setIsSending(true); // Disable "Send" button and show loading state
    const queryText = inputText.trim();

    if (!queryText) {
      toast.error('Please type a message to send.'); // Basic validation - message cannot be empty
      setIsSending(false);
      return;
    }

    try {
      // Call onSendMessage callback prop - to handle API call and message sending in parent component (ChatbotWindow)
      await onSendMessage(queryText); // Pass user query text to onSendMessage callback

      setInputText(''); // Clear input text area after sending message
      setIsSending(false); // Re-enable "Send" button after success

    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again.'); // Basic error feedback
      setIsSending(false); // Re-enable "Send" button even on error
    }
  };


  return (
    <div className="flex rounded-full shadow-md bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 overflow-hidden">
      <textarea
        rows="1"
        placeholder="Type your message..."
        className="flex-1 shadow-none appearance-none border-none rounded-l-full py-3 px-5 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 resize-none bg-transparent"
        value={inputText}
        onChange={handleInputChange}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendClick(); }}} // Handle Enter key for sending (without Shift)
      />
      <button
        onClick={handleSendClick}
        className={`bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 px-8 rounded-r-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-200 ${isSending ? 'opacity-50 cursor-wait' : ''}`}
        type="button" // Type "button" to prevent form submission
        disabled={isSending} // Disable button during sending
      >
        {isSending ? 'Sending...' : 'Send'} {/* Dynamic button text */}
      </button>
    </div>
  );
};

export default ChatInput;