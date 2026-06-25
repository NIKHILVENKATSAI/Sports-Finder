function Leaderboard() {
  const players = [
    {
      name: "Nikhil",
      points: 150,
    },
    {
      name: "Rahul",
      points: 120,
    },
    {
      name: "Arjun",
      points: 100,
    },
    {
      name: "Kiran",
      points: 90,
    },
    {
      name: "Divya",
      points: 80,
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
        🏆 Leaderboard
      </h1>

      {players.map((player, index) => (
        <div
          key={index}
          style={{
            background: "#1e293b",
            maxWidth: "600px",
            margin: "15px auto",
            padding: "20px",
            borderRadius: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2>
            #{index + 1} {player.name}
          </h2>

          <h2>⭐ {player.points}</h2>
        </div>
      ))}
    </div>
  );
}

export default Leaderboard;