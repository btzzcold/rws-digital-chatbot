import React, { useState, useRef, useEffect } from 'react';
import './Chat.css';

const MessageBubble = ({ message, sender, timestamp }) => {
  // Format message: convert \n to <br> for proper paragraph display
  const formatMessage = (text) => {
    return text.split('\n').map((line, i, arr) => (
      <React.Fragment key={i}>
        {line}
        {i < arr.length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <div className={`message-bubble ${sender}`}>
      <div className="message-content">{formatMessage(message)}</div>
      <div className="message-time">{timestamp}</div>
    </div>
  );
};

const ChatWindow = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="chat-empty">
          <p>👋 Hello! I'm IRON, your RWS assistant.</p>
          <p>Ask me about attractions, dining, or experiences!</p>
        </div>
      ) : (
        messages.map((msg, idx) => (
          <MessageBubble
            key={idx}
            message={msg.text}
            sender={msg.sender}
            timestamp={msg.timestamp}
          />
        ))
      )}
      {isLoading && (
        <div className="message-bubble bot loading">
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

const InputField = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="input-container">
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message..."
        disabled={isLoading}
        className="chat-input"
      />
      <button onClick={handleSend} disabled={isLoading} className="send-button">
        {isLoading ? '⏳' : '➤'}
      </button>
    </div>
  );
};

const ARButton = ({ text, figmaLink = '#' }) => {
  return (
    <a href={figmaLink} target="_blank" rel="noopener noreferrer" className="ar-button">
      🌐 {text}
    </a>
  );
};

export { ChatWindow, InputField, MessageBubble, ARButton };
