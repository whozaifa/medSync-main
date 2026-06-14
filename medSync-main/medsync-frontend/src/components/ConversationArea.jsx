import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ConversationArea = ({ messages }) => {
  const conversationEndRef = useRef(null);

  // Typing animation states for bot messages
  const [typingText, setTypingText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Dynamic initial greeting with fade animations
  const greetings = [
    "Hello! I'm MedSync Health Assistant. Ask me anything about health or medicine. For example, 'What are the symptoms of diabetes?'",
    "Hi there! I'm MedSync Health Assistant, ready to help with your health questions. Try asking about managing a cold or flu!",
    "Greetings! I'm MedSync Health Assistant. Feel free to ask any health-related question, like 'How do I lower my blood pressure?'",
    "Welcome! I'm MedSync Health Assistant. Ask me something health-related, such as 'What are common signs of vitamin D deficiency?'"
  ];
  const [initialMessage, setInitialMessage] = useState('');
  const [showInitial, setShowInitial] = useState(true);
  const [fadeClass, setFadeClass] = useState('opacity-0');

  // On mount, choose a random greeting and trigger fade-in
  useEffect(() => {
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    setInitialMessage(randomGreeting);
    setTimeout(() => {
      setFadeClass('opacity-100');
    }, 100);
  }, []);

  // Autoscroll to the bottom when messages update
  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Fade-out the initial greeting when a new message arrives
  useEffect(() => {
    if (messages.length > 0 && showInitial) {
      setFadeClass('opacity-0');
      const timer = setTimeout(() => {
        setShowInitial(false);
      }, 500); // Duration should match the transition duration
      return () => clearTimeout(timer);
    }
  }, [messages, showInitial]);

  // Typing animation for the latest bot message
  useEffect(() => {
    if (messages.length > 0 && messages[messages.length - 1].sender === 'bot') {
      const lastBotMessage = messages[messages.length - 1];
      setTypingText('');
      setIsTyping(true);

      let charIndex = 0;
      const intervalId = setInterval(() => {
        if (charIndex < lastBotMessage.text.length) {
          setTypingText(prev => prev + lastBotMessage.text[charIndex]);
          charIndex++;
        } else {
          clearInterval(intervalId);
          setIsTyping(false);
        }
      }, 20); // Typing speed (in milliseconds)

      return () => clearInterval(intervalId);
    } else {
      setIsTyping(false);
    }
  }, [messages]);

  return (
    <div className="space-y-3">
      {messages.length === 0 && showInitial ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.5 }}
          className={`flex justify-start transition-opacity duration-500 ${fadeClass}`}
        >
          <div className="max-w-sm rounded-lg p-3 bg-gradient-to-br from-blue-100/80 via-green-100/80 to-purple-100/80 dark:from-blue-900/60 dark:via-green-900/60 dark:to-purple-900/60 text-gray-900 dark:text-white shadow-md backdrop-blur">
            <p className="text-sm">{initialMessage}</p>
          </div>
        </motion.div>
      ) : (
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-sm rounded-lg p-3 shadow-md backdrop-blur ${message.sender === 'user'
                ? 'bg-gradient-to-br from-blue-200/80 to-blue-400/80 dark:from-blue-800/80 dark:to-blue-900/80 text-gray-900 dark:text-white'
                : 'bg-gradient-to-br from-gray-100/80 via-green-100/80 to-purple-100/80 dark:from-gray-800/80 dark:via-green-900/60 dark:to-purple-900/60 text-gray-900 dark:text-white'}`}>
                {message.sender === 'bot' && isTyping && index === messages.length - 1 ? (
                  <div
                    className="text-sm"
                    dangerouslySetInnerHTML={{ __html: typingText.replace(/\n/g, '<br>') }}
                  />
                ) : (
                  message.sender === 'bot' ? (
                    <div
                      className="text-sm"
                      dangerouslySetInnerHTML={{ __html: message.text.replace(/\n/g, '<br>') }}
                    />
                  ) : (
                    <p className="text-sm">{message.text}</p>
                  )
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
      <div ref={conversationEndRef} />
    </div>
  );
};

export default ConversationArea;
