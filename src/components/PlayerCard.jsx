function PlayerCard({ name, game, location }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "10px",
        margin: "10px",
        color: "white",
      }}
    >
      <h3>{name}</h3>
      <p>Game: {game}</p>
      <p>Location: {location}</p>
    </div>
  );
}

export default PlayerCard;