import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import ChatInput from './ChatInput';
import './styles.css';

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi, I'm Nova. Ask me anything.",
    },
  ]);
  const [isWaiting, setIsWaiting] = useState(false);

  const sendMessage = async (text) => {
    const userMessage = { role: 'user', content: text };
    const typingMessage = { role: 'assistant', content: 'typing...' };

    setIsWaiting(true);
    setMessages((prev) => [...prev, userMessage, typingMessage]);

    try {
      const res = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      const data = await res.json();
      const responseText = typeof data?.response === 'string' ? data.response : '';
      const assistantMessage = {
        role: 'assistant',
        content: responseText || 'Sorry, I did not understand that response.',
      };

      setMessages((prev) => {
        const next = [...prev];
        const typingIndex = next
          .map((m) => m.content)
          .lastIndexOf('typing...');

        if (typingIndex !== -1) {
          next[typingIndex] = assistantMessage;
          return next;
        }

        return [...next, assistantMessage];
      });
    } catch (err) {
      const errorText = err instanceof Error ? err.message : 'Unknown error';
      const assistantMessage = {
        role: 'assistant',
        content: `Error: ${errorText}`,
      };

      setMessages((prev) => {
        const next = [...prev];
        const typingIndex = next
          .map((m) => m.content)
          .lastIndexOf('typing...');

        if (typingIndex !== -1) {
          next[typingIndex] = assistantMessage;
          return next;
        }

        return [...next, assistantMessage];
      });
    } finally {
      setIsWaiting(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">Nova 🤖</div>
          <div className="mood">Mood: Curious 🤔</div>
        </div>
      </header>

      <ChatWindow messages={messages} />
      <ChatInput onSend={sendMessage} disabled={isWaiting} />
    </div>
  );
}

export default App;
