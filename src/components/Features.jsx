function Features() {
  return (
    <div
      style={{
        padding: "50px",
        textAlign: "center",
      }}
    >
      <h2>Why Choose Sports Finder?</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          📍 Find Nearby Players
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          🎮 Multiple Games
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          🤝 Connect Easily
        </div>
      </div>
    </div>
  );
}

export default Features;