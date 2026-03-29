import { useState, useCallback } from 'react';

const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarState, setAvatarState] = useState('idle');
  const [sessionId] = useState(`session_${Date.now()}`);
  const [history, setHistory] = useState([]);

  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    // Add user message
    const timestamp = new Date().toLocaleTimeString();
    setMessages((prev) => [...prev, { text: userMessage, sender: 'user', timestamp }]);
    setHistory((prev) => [...prev, { role: 'user', content: userMessage }]);

    // Update avatar to listening state
    setAvatarState('listening');
    setIsLoading(true);

    try {
      // Call backend API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          sessionId,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      // Update avatar to speaking state
      setAvatarState('speaking');

      // Simulate reading time (makes it feel more natural)
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Add bot message
      const botTimestamp = new Date().toLocaleTimeString();
      setMessages((prev) => [...prev, { text: data.response, sender: 'bot', timestamp: botTimestamp }]);
      setHistory((prev) => [...prev, { role: 'bot', content: data.response }]);

      // Update avatar to happy state
      setAvatarState('happy');

      // Return to idle after 2 seconds
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setAvatarState('idle');
    } catch (error) {
      console.error('Chat error:', error);

      // Update avatar to error state
      setAvatarState('error');

      // Add error message
      const errorTimestamp = new Date().toLocaleTimeString();
      setMessages((prev) => [
        ...prev,
        {
          text: 'Sorry, I encountered an error. Please try again.',
          sender: 'bot',
          timestamp: errorTimestamp,
        },
      ]);

      // Return to idle after 2 seconds
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setAvatarState('idle');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, history]);

  return {
    messages,
    isLoading,
    avatarState,
    sendMessage,
    sessionId,
  };
};

export default useChat;
