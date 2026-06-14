import React, { useState } from 'react';
import ChatbotIcon from './ChatbotIcon';
import ChatbotWindow from './ChatbotWindow';

const HealthbotWidget = () => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const handleToggleChatbot = () => {
    setIsChatbotOpen(prevState => !prevState);
  };

  return (
    <div className="fixed bottom-16 right-6 z-50">
      {/* Chatbot Window Container */}
      <div 
        className={`absolute transition-all duration-300 ease-out ${
          isChatbotOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`} 
        style={{ transformOrigin: 'bottom right', bottom: '3rem', right: 0 }}
      >
        <ChatbotWindow onClose={handleToggleChatbot} />
      </div>

      {/* Chatbot Icon - Always Visible */}
      <ChatbotIcon isOpen={isChatbotOpen} onToggle={handleToggleChatbot} />
    </div>
  );
};

export default HealthbotWidget;
