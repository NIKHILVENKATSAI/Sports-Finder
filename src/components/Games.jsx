function Games() {
  const games = [
    "♟ Chess",
    "🎯 Carrom",
    "🏸 Badminton",
    "🏓 Table Tennis",
    "⚽ Football",
    "🏏 Cricket",
  ];

  return (
    <div
      style={{
        padding: "50px",
        textAlign: "center",
      }}
    >
      <h2>Popular Games</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {games.map((game, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "25px",
              width: "200px",
              borderRadius: "10px",
            }}
          >
            <h3>{game}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Games;