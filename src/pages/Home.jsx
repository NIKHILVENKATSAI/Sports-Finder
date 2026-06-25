import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const savedPlayers =
      JSON.parse(localStorage.getItem("players")) || [];

    setPlayers(savedPlayers.slice(0, 3));
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom, #0f172a, #1e293b)",
        color: "white",
        padding: "40px 20px",
      }}
    >
      {/* HERO SECTION */}

      <div
        style={{
          textAlign: "center",
          marginTop: "60px",
        }}
      >
        <h1
          style={{
            fontSize: "70px",
            marginBottom: "10px",
          }}
        >
          🏸 Sports Finder
        </h1>

        <h2
          style={{
            color: "#94a3b8",
            marginBottom: "20px",
          }}
        >
          Find Sports Partners Near You
        </h2>

        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            lineHeight: "1.8",
            color: "#cbd5e1",
            fontSize: "18px",
          }}
        >
          Connect with players, create matches,
          join communities, chat with teammates,
          and grow your sports network.
        </p>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <Link to="/findplayers">
            <button
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "15px 30px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Find Players
            </button>
          </Link>

          <Link to="/match">
            <button
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                padding: "15px 30px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Create Match
            </button>
          </Link>
        </div>
      </div>

      {/* STATS SECTION */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "80px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h1>👥</h1>
          <h2>120+</h2>
          <p>Players</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h1>🏆</h1>
          <h2>35+</h2>
          <p>Matches</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h1>💬</h1>
          <h2>500+</h2>
          <p>Chats</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h1>🌍</h1>
          <h2>10+</h2>
          <p>Cities</p>
        </div>
      </div>

      {/* FEATURES */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginTop: "80px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>👥 Players</h2>
          <p>Find sports partners instantly.</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>🏆 Matches</h2>
          <p>Create and join local matches.</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>💬 Chat</h2>
          <p>Connect with teammates easily.</p>
        </div>
      </div>

      {/* POPULAR SPORTS */}

      <div
        style={{
          textAlign: "center",
          marginTop: "90px",
        }}
      >
        <h1>Popular Sports</h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          {[
            "🏏 Cricket",
            "⚽ Football",
            "🏸 Badminton",
            "♟ Chess",
            "🏐 Volleyball",
          ].map((sport) => (
            <div
              key={sport}
              style={{
                background: "#1e293b",
                padding: "20px",
                borderRadius: "10px",
                width: "180px",
              }}
            >
              <h3>{sport}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED PLAYERS */}

      <div
        style={{
          textAlign: "center",
          marginTop: "90px",
        }}
      >
        <h1>⭐ Featured Players</h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          {players.length === 0 ? (
            <p>No Players Added Yet</p>
          ) : (
            players.map((player, index) => (
              <div
                key={index}
                style={{
                  background: "#1e293b",
                  padding: "20px",
                  borderRadius: "15px",
                  width: "250px",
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
                      border: "3px solid #2563eb",
                    }}
                  />
                )}

                <h3>{player.name}</h3>

                <p>🎮 {player.game}</p>

                <p>⭐ {player.skill}</p>

                <p>📍 {player.location}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* FOOTER */}

      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          color: "#94a3b8",
        }}
      >
        <hr
          style={{
            borderColor: "#334155",
            marginBottom: "20px",
          }}
        />

        <p>Sports Finder © 2026</p>
        <p>Connect • Play • Compete</p>
      </div>
    </div>
  );
}

export default Home;