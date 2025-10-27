import React, { useState, useEffect } from 'react';
import { StompSessionProvider, useSubscription, useStompClient } from 'react-stomp-hooks';
import './App.css'; // For basic styling

const ChatRoom = () => {
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [username, setUsername] = useState('');
  const [isConnected, setIsConnected] = useState(false);

  const stompClient = useStompClient();

  // Hook to subscribe to the public chat room
  useSubscription("/topic/publicChatRoom", (message) => {
    const receivedMessage = JSON.parse(message.body);
    setMessages((prevMessages) => [...prevMessages, receivedMessage]);
  });

  useEffect(() => {
    if (stompClient && username && !isConnected) {
      // Send a JOIN message when connected and username is set
      const joinMessage = { sender: username, type: 'JOIN', content: 'joined!' };
      stompClient.publish({
        destination: "/app/chat.addUser",
        body: JSON.stringify(joinMessage),
      });
      setIsConnected(true);
    }
  }, [stompClient, username, isConnected]);

  const sendMessage = () => {
    if (stompClient && currentMessage && username) {
      const chatMessage = {
        sender: username,
        content: currentMessage,
        type: 'CHAT',
      };
      stompClient.publish({
        destination: "/app/chat.sendMessage",
        body: JSON.stringify(chatMessage),
      });
      setCurrentMessage('');
    }
  };

  const handleUsernameSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      // Username is set, the useEffect will handle sending the JOIN message
    }
  };

  if (!username) {
    return (
      <div className="chat-container">
        <form onSubmit={handleUsernameSubmit} className="username-form">
          <input
            type="text"
            placeholder="Enter your username"
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            required
          />
          <button type="submit">Join Chat</button>
        </form>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Public Chat Room - Welcome, {username}!</h2>
      </div>
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message-item ${msg.sender === username ? 'self' : ''}`}>
            {msg.type === 'JOIN' ? (
              <span className="join-leave-message">{msg.sender} has joined the chat!</span>
            ) : (
              <>
                <span className="sender-name">{msg.sender}:</span>
                <span className="message-content">{msg.content}</span>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={currentMessage}
          onChange={(e) => setCurrentMessage(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              sendMessage();
            }
          }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

function App() {
  // The URL for the Spring Boot WebSocket endpoint
  const websocketUrl = "http://localhost:8088/ws-chat";

  return (
    <div className="App">
<StompSessionProvider
  url={websocketUrl}
  debug={(str) => {
    // This function handles the debug output
    console.log("STOMP Debug:", str);
  }}
>
  <ChatRoom />
</StompSessionProvider>
    </div>
  );
}

export default App;