import React, { useState, useEffect } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Ask the backend machine for messages every 3 seconds
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchMessages = () => {
      fetch('http://localhost:5000/api/messages')
        .then((res) => res.json())
        .then((data) => setMessages(data))
        .catch((err) => console.error("Error fetching messages:", err));
    };

    fetchMessages(); 
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  // Send a new message to the backend machine
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    fetch('http://localhost:5000/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender: username, text: inputText }),
    })
      .then((res) => res.json())
      .then((newMessage) => {
        setMessages([...messages, newMessage]);
        setInputText('');
      })
      .catch((err) => console.error("Error sending message:", err));
  };

  // Login action
  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) setIsLoggedIn(true);
  };

  // Screen 1: The Login Box
  if (!isLoggedIn) {
    return (
      <div style={styles.loginContainer}>
        <div style={styles.loginCard}>
          <h2 style={{ color: '#333', fontWeight: 'bold', marginBottom: '20px'}}>Vedaz Chat Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Enter your name..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>Join Chatroom</button>
          </form>
        </div>
      </div>
    );
  }

  // Screen 2: The Chat Window
  return (
    <div style={styles.chatContainer}>
      <header style={styles.header}>
        <h3>Chat Room (Logged in as: {username})</h3>
      </header>

      <div style={styles.messagesWindow}>
        {messages.map((msg) => {
          const isMe = msg.sender.toLowerCase() === username.toLowerCase();
          return (
            <div key={msg.id} style={{ ...styles.messageRow, justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
              <div style={{ ...styles.bubble, backgroundColor: isMe ? '#0078ff' : '#e5e5ea', color: isMe ? '#fff' : '#000' }}>
                <span style={styles.senderName}>{msg.sender}</span>
                <p style={styles.messageText}>{msg.text}</p>
                <span style={{ ...styles.timestamp, color: isMe ? '#eaeaea' : '#8e8e93' }}>{msg.timestamp}</span>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSendMessage} style={styles.inputArea}>
        <input
          type="text"
          placeholder="Type a message..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={styles.chatInput}
        />
        <button type="submit" style={styles.sendButton}>Send</button>
      </form>
    </div>
  );
}

// Styling definitions
const styles = {
  loginContainer: { display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', fontFamily: 'sans-serif' },
  loginCard: { background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center' },
  input: { width: '85%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ccc' },
  button: { width: '92%', padding: '10px', backgroundColor: '#0078ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  chatContainer: { display: 'flex', flexDirection: 'column', height: '90vh', maxWidth: '600px', margin: '0 auto', border: '1px solid #ddd', fontFamily: 'sans-serif' },
  header: { backgroundColor: '#0078ff', color: '#fff', padding: '15px', textAlign: 'center' },
  messagesWindow: { flex: 1, padding: '15px', overflowY: 'auto', backgroundColor: '#f9f9f9' },
  messageRow: { display: 'flex', margin: '8px 0' },
  bubble: { padding: '10px 14px', borderRadius: '16px', maxWidth: '70%', position: 'relative' },
  senderName: { fontSize: '0.75rem', fontWeight: 'bold', display: 'block', marginBottom: '3px' },
  messageText: { margin: 0, padding: 0, fontSize: '0.95rem' },
  timestamp: { fontSize: '0.65rem', display: 'block', textAlign: 'right', marginTop: '4px' },
  inputArea: { display: 'flex', padding: '10px', borderTop: '1px solid #ddd', backgroundColor: '#fff' },
  chatInput: { flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ccc', outline: 'none' },
  sendButton: { marginLeft: '10px', padding: '0 20px', backgroundColor: '#0078ff', color: '#fff', border: 'none', borderRadius: '20px', cursor: 'pointer' }
};

export default App;