import React from 'react';

function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  const isTyping = message.role === 'assistant' && message.content === 'typing...';

  const bubbleClassName = [
    'message-bubble',
    isUser ? 'message-user' : 'message-assistant',
    isTyping ? 'message-typing' : null,
  ]
    .filter(Boolean)
    .join(' ');

  const displayText = isTyping ? 'Nova: typing...' : message.content;

  return (
    <div className={bubbleClassName}>
      <div className="message-text">{displayText}</div>
    </div>
  );
}

export default MessageBubble;
