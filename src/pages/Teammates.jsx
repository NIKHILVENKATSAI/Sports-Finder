import { useEffect, useState } from "react";

function Teammates() {
  const [teammates, setTeammates] = useState([]);

  useEffect(() => {
    const savedTeammates =
      JSON.parse(localStorage.getItem("acceptedPlayers")) || [];

    setTeammates(savedTeammates);
  }, []);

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
        🤝 My Teammates
      </h1>

      {teammates.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>
          No Teammates Yet
        </h2>
      ) : (
        teammates.map((player, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "20px",
              textAlign: "center",
              maxWidth: "600px",
              margin: "20px auto",
            }}
          >
            {player.image && (
              <img
                src={player.image}
                alt="player"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "10px",
                }}
              />
            )}

            <h2>{player.name}</h2>
            <p>🎮 {player.game}</p>
            <p>⭐ {player.skill}</p>
            <p>📍 {player.location}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Teammates;