function Message({ text, sender }) {
  return (
    <div
      style={{
        textAlign: sender === "user" ? "right" : "left",
        margin: "10px",
      }}
    >
      <span
        style={{
          display: "inline-block",
          padding: "10px",
          borderRadius: "10px",
          background: sender === "user" ? "#007bff" : "#eee",
          color: sender === "user" ? "#fff" : "#000",
        }}
      >
        {text}
      </span>
    </div>
  );
}

export default Message;

