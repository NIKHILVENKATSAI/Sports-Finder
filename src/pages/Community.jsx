function Community() {
  const joinGroup = (group) => {
    alert(`You joined ${group}!`);
  };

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
          marginBottom: "40px",
        }}
      >
        Community Groups
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>🏏 Cricket Club</h2>

          <button
            onClick={() => joinGroup("Cricket Club")}
          >
            Join Group
          </button>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>🏸 Badminton Club</h2>

          <button
            onClick={() => joinGroup("Badminton Club")}
          >
            Join Group
          </button>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>♟️ Chess Club</h2>

          <button
            onClick={() => joinGroup("Chess Club")}
          >
            Join Group
          </button>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>⚽ Football Club</h2>

          <button
            onClick={() => joinGroup("Football Club")}
          >
            Join Group
          </button>
        </div>
      </div>
    </div>
  );
}

export default Community;