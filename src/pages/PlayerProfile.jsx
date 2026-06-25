import { useParams } from "react-router-dom";

function PlayerProfile() {
  const { id } = useParams();

  const players =
    JSON.parse(localStorage.getItem("players")) || [];

  const player = players[id];

  if (!player) {
    return (
      <h1
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Player Not Found
      </h1>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "auto",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "10px",
          textAlign: "center",
        }}
      >
        {player.image && (
          <img
            src={player.image}
            alt="profile"
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #2563eb",
            }}
          />
        )}

        <h1>{player.name}</h1>

        <p>🎮 Game: {player.game}</p>

        <p>⭐ Skill: {player.skill}</p>

        <p>🕒 Availability: {player.availability}</p>

        <p>📍 Location: {player.location}</p>

        <p>📞 Phone: {player.phone}</p>

        <h2 style={{ marginTop: "20px" }}>
          🏅 Achievements
        </h2>

        <p>🔥 Active Player</p>
        <p>🏆 Match Creator</p>
        <p>⭐ Community Member</p>
      </div>
    </div>
  );
}

export default PlayerProfile;