import { useState } from "react";
import ChatInput from "./ChatInput";
import ChatBox from "./ChatBox";

function App() {
  const [messages, setMessages] = useState([]);

  const handleSend = async (text) => {
    // 1. Add user message
    const userMessage = {
      text: text,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      // 2. Call backend API
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      // 3. Add AI response
      const botMessage = {
        text: data.reply,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      console.error("Error:", error);

      // 4. Error handling
      const errorMessage = {
        text: "Error connecting to AI",
        sender: "bot",
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>AI Chat App</h1>

      {/* Chat messages */}
      <ChatBox messages={messages} />

      {/* Input box */}
      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default App;
