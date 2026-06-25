import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function FindPlayers() {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedGame, setSelectedGame] = useState("All");

  useEffect(() => {
    const savedPlayers =
      JSON.parse(localStorage.getItem("players")) || [];

    setPlayers(savedPlayers);
  }, []);

  const sendRequest = (player) => {
    const requests =
      JSON.parse(localStorage.getItem("requests")) || [];

    requests.push(player);

    localStorage.setItem(
      "requests",
      JSON.stringify(requests)
    );

    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push(
      `📨 Request sent to ${player.name}`
    );

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    alert("Request Sent Successfully!");
  };

  const addToFavorites = (player) => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const alreadyExists = favorites.some(
      (fav) => fav.name === player.name
    );

    if (alreadyExists) {
      alert("Player already in favorites!");
      return;
    }

    favorites.push(player);

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

    alert("Added to Favorites ❤️");
  };

  const filteredPlayers = players.filter((player) => {
    const matchesSearch =
      player.name?.toLowerCase().includes(search.toLowerCase()) ||
      player.game?.toLowerCase().includes(search.toLowerCase()) ||
      player.location?.toLowerCase().includes(search.toLowerCase());

    const matchesGame =
      selectedGame === "All"
        ? true
        : player.game?.toLowerCase() ===
          selectedGame.toLowerCase();

    return matchesSearch && matchesGame;
  });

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
          fontSize: "55px",
          marginBottom: "20px",
        }}
      >
        Find Players
      </h1>

      <div style={{ textAlign: "center" }}>
        <input
          type="text"
          placeholder="Search Name, Game or Location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            width: "350px",
            borderRadius: "10px",
            border: "none",
            marginBottom: "20px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        {[
          "All",
          "Cricket",
          "Football",
          "Badminton",
          "Chess",
        ].map((game) => (
          <button
            key={game}
            onClick={() => setSelectedGame(game)}
            style={{
              background:
                selectedGame === game
                  ? "#2563eb"
                  : "#1e293b",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            {game}
          </button>
        ))}
      </div>

      {filteredPlayers.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>
          No Players Found
        </h2>
      ) : (
        filteredPlayers.map((player, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              borderRadius: "20px",
              padding: "25px",
              marginBottom: "25px",
              textAlign: "center",
              maxWidth: "550px",
              margin: "20px auto",
              boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
            }}
          >
            {player.image && (
              <img
                src={player.image}
                alt="profile"
                style={{
                  width: "140px",
                  height: "140px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "4px solid #2563eb",
                  marginBottom: "15px",
                }}
              />
            )}

            <h2
              style={{
                fontSize: "30px",
                marginBottom: "10px",
              }}
            >
              {player.name}
            </h2>

            <p>🎮 Game: {player.game}</p>

            <p>⭐ Skill: {player.skill}</p>

            <p>🕒 Availability: {player.availability}</p>

            <p>📍 Location: {player.location}</p>

            <p>📞 Phone: {player.phone}</p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "20px",
              }}
            >
              <button
                onClick={() => sendRequest(player)}
                style={{
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                Send Request
              </button>

              <Link to={`/player/${index}`}>
                <button
                  style={{
                    background: "#f59e0b",
                    color: "white",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  View Profile
                </button>
              </Link>

              <button
                onClick={() => addToFavorites(player)}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                ❤️ Favorite
              </button>

              {player.phone && (
                <a
                  href={`https://wa.me/${player.phone}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button
                    style={{
                      background: "#22c55e",
                      color: "white",
                      border: "none",
                      padding: "12px 20px",
                      borderRadius: "10px",
                      cursor: "pointer",
                    }}
                  >
                    WhatsApp
                  </button>
                </a>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default FindPlayers;