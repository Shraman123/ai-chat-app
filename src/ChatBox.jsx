function ChatBox({ messages }) {
  return (
    <div style={{ marginTop: "20px" }}>
      {messages.map((msg, index) => (
        <p key={index}>
          <strong>{msg.sender}:</strong> {msg.text}
        </p>
      ))}
    </div>
  );
}

export default ChatBox;
