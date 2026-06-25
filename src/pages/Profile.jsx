import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  const [favorites, setFavorites] = useState([]);
  const [teammates, setTeammates] = useState([]);
  const [requests, setRequests] = useState([]);

  const profileName =
    localStorage.getItem("profileName") ||
    "Sports Finder User";

  const profileEmail =
    localStorage.getItem("profileEmail") ||
    "Not Added";

  const profilePhone =
    localStorage.getItem("profilePhone") ||
    "Not Added";

  const profileImage =
    localStorage.getItem("profileImage");

  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const savedTeammates =
      JSON.parse(localStorage.getItem("acceptedPlayers")) || [];

    const savedRequests =
      JSON.parse(localStorage.getItem("requests")) || [];

    setFavorites(savedFavorites);
    setTeammates(savedTeammates);
    setRequests(savedRequests);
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
      <div
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "15px",
          textAlign: "center",
          maxWidth: "800px",
          margin: "0 auto 40px",
        }}
      >
        <img
          src={
            profileImage ||
            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          }
          alt="profile"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid #2563eb",
            marginBottom: "15px",
          }}
        />

        <h1>👤 My Profile</h1>

        <h3>{profileName}</h3>

        <p>📧 {profileEmail}</p>

        <p>📞 {profilePhone}</p>

        <Link to="/editprofile">
          <button
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Edit Profile
          </button>
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "50px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h2>{favorites.length}</h2>
          <p>❤️ Favorites</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h2>{teammates.length}</h2>
          <p>🤝 Teammates</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            width: "200px",
            textAlign: "center",
          }}
        >
          <h2>{requests.length}</h2>
          <p>📨 Requests</p>
        </div>
      </div>

      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        ❤️ Favorite Players
      </h2>

      {favorites.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>
          No Favorite Players Yet
        </h3>
      ) : (
        favorites.map((player, index) => (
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
                  border: "3px solid #2563eb",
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

export default Profile;