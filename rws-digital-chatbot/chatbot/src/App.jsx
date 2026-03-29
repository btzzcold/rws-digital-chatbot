import React from 'react';
import IronManAvatar from './components/Avatar/IronManAvatar';
import { ChatWindow, InputField } from './components/Chat/Chat';
import useChat from './hooks/useChat';
import './App.css';

function App() {
  const { messages, isLoading, avatarState, sendMessage } = useChat();

  return (
    <div className="app-container">
      <div className="chat-page">
        {/* Header */}
        <div className="header">
          <h1>🌟 RWS Digital Assistant</h1>
          <p>Powered by IRON</p>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Avatar Section */}
          <div className="avatar-section">
            <IronManAvatar state={avatarState} />
          </div>

          {/* Chat Section */}
          <div className="chat-section">
            <ChatWindow messages={messages} isLoading={isLoading} />
            <InputField onSendMessage={sendMessage} isLoading={isLoading} />
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>💡 Try asking: "What attractions are available?" or "Tell me about dining options"</p>
        </div>
      </div>
    </div>
  );
}

export default App;
