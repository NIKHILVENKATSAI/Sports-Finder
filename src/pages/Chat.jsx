function Chat() {
  const messages = [
    {
      sender: "Rahul",
      text: "Hi bro, cricket aadthava?",
    },
    {
      sender: "Nikhil",
      text: "Sure bro, evening 6 PM?",
    },
    {
      sender: "Rahul",
      text: "Done 👍",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          marginBottom: "30px",
        }}
      >
        Chat Room 💬
      </h1>

      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              marginBottom: "15px",
            }}
          >
            <strong>{msg.sender}</strong>

            <p>{msg.text}</p>
          </div>
        ))}

        <input
          type="text"
          placeholder="Type Message..."
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            borderRadius: "5px",
            border: "none",
          }}
        />

        <button
          style={{
            marginTop: "10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;