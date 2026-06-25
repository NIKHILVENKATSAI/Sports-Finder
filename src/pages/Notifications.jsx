function Notifications() {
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
        🔔 Notifications
      </h1>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "15px",
          }}
        >
          🎉 Welcome to Sports Finder!
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "15px",
          }}
        >
          📩 Match requests will appear here.
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          🤝 Accepted teammates notifications will appear here.
        </div>
      </div>
    </div>
  );
}

export default Notifications;