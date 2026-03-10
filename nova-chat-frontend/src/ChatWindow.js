import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

function ChatWindow({ messages }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <main className="chat-window" aria-label="Chat messages">
      <div className="chat-window-inner">
        {messages.map((message, idx) => (
          <MessageBubble key={idx} message={message} />
        ))}
        <div ref={endRef} />
      </div>
    </main>
  );
}

export default ChatWindow;
