import React, { useState, useEffect } from "react";
import API from "../api";

function Chat() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const fetchChats = async () => {
    try {
      const res = await API.get("/chats");
      setChats(res.data);
    } catch (err) {
      alert("Failed to fetch chats");
    }
  };

  useEffect(() => {
    fetchChats();
  }, []);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { message, response: null };
    setChats([...chats, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      const res = await API.post("/chat", { message });
      const newChat = { message, response: res.data.response };
      setChats((prevChats) => {
        const updated = [...prevChats];
        updated[updated.length - 1] = newChat;
        return updated;
      });
    } catch (err) {
      alert("Failed to send message");
    } finally {
      setIsTyping(false);
    }
  };

  const clearChats = () => {
    setChats([]);
  };

  return (
    <div style={wrapperStyle}>
      <div style={chatBoxStyle}>
        <h2 style={headingStyle}>Chat with HelloAI</h2>

        <div style={chatAreaStyle}>
          {chats.map((chat, i) => (
            <div key={i} style={{ marginBottom: "1.2rem" }}>
              <div style={userBubbleStyle}>
                <strong>You:</strong> {chat.message}
              </div>
              <div style={botBubbleStyle}>
                <strong>HelloAI:</strong>{" "}
                {chat.response !== null ? (
                  chat.response
                ) : (
                  <em style={{ color: "#999" }}>Thinking...</em>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={typingContainer}>
              <span style={dotStyle}></span>
              <span style={{ ...dotStyle, animationDelay: "0.2s" }}></span>
              <span style={{ ...dotStyle, animationDelay: "0.4s" }}></span>
            </div>
          )}
        </div>

        <div style={inputSectionStyle}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            style={inputStyle}
          />
          <button onClick={sendMessage} style={sendButtonStyle}>
            Send
          </button>
          <button onClick={clearChats} style={clearButtonStyle}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Style Definitions ---
const wrapperStyle = {
  minHeight: "100vh",
  background: "linear-gradient(to right, #f5f7fa, #c3cfe2)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "2rem",
  fontFamily: "'Segoe UI', sans-serif",
};

const chatBoxStyle = {
  width: "100%",
  maxWidth: "700px",
  background: "#ffffff",
  borderRadius: "16px",
  padding: "2rem",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const headingStyle = {
  textAlign: "center",
  marginBottom: "1.5rem",
  color: "#2c3e50",
};

const chatAreaStyle = {
  border: "1px solid #e0e0e0",
  borderRadius: "12px",
  padding: "1rem",
  height: "360px",
  overflowY: "auto",
  background: "#fefefe",
};

const userBubbleStyle = {
  background: "#e1f5fe",
  borderRadius: "12px",
  padding: "10px 14px",
  marginBottom: "0.5rem",
  color: "#0277bd",
  maxWidth: "80%",
};

const botBubbleStyle = {
  background: "#ede7f6",
  borderRadius: "12px",
  padding: "10px 14px",
  color: "#5e35b1",
  maxWidth: "80%",
};

const inputSectionStyle = {
  display: "flex",
  gap: "10px",
  marginTop: "1.5rem",
};

const inputStyle = {
  flex: 1,
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const sendButtonStyle = {
  padding: "10px 16px",
  background: "#4CAF50",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const clearButtonStyle = {
  padding: "10px 16px",
  background: "#f44336",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const typingContainer = {
  display: "flex",
  gap: "6px",
  marginTop: "0.5rem",
  paddingLeft: "10px",
};

const dotStyle = {
  width: "8px",
  height: "8px",
  background: "#999",
  borderRadius: "50%",
  animation: "blink 1.4s infinite both",
};

// Keyframes for dot animation
const style = document.createElement("style");
style.textContent = `
@keyframes blink {
  0%, 80%, 100% { opacity: 0; }
  40% { opacity: 1; }
}`;
document.head.appendChild(style);

export default Chat;
