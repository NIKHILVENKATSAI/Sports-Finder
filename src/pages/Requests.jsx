import { useState } from "react";

function Requests() {
  const [requests, setRequests] = useState(
    JSON.parse(localStorage.getItem("requests")) || []
  );

  const acceptRequest = (index) => {
    const acceptedPlayer = requests[index];

    const acceptedPlayers =
      JSON.parse(localStorage.getItem("acceptedPlayers")) || [];

    acceptedPlayers.push(acceptedPlayer);

    localStorage.setItem(
      "acceptedPlayers",
      JSON.stringify(acceptedPlayers)
    );

    alert("Request Accepted!");

    const updatedRequests = requests.filter(
      (_, i) => i !== index
    );

    setRequests(updatedRequests);

    localStorage.setItem(
      "requests",
      JSON.stringify(updatedRequests)
    );
  };

  const rejectRequest = (index) => {
    alert("Request Rejected!");

    const updatedRequests = requests.filter(
      (_, i) => i !== index
    );

    setRequests(updatedRequests);

    localStorage.setItem(
      "requests",
      JSON.stringify(updatedRequests)
    );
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
          fontSize: "50px",
          marginBottom: "30px",
        }}
      >
        Play Requests
      </h1>

      {requests.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>
          No Requests Yet
        </h2>
      ) : (
        requests.map((player, index) => (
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
                  border: "3px solid #2563eb",
                }}
              />
            )}

            <h2>{player.name}</h2>

            <p>🎮 {player.game}</p>

            <p>⭐ {player.skill}</p>

            <p>📍 {player.location}</p>

            <p>📞 {player.phone}</p>

            <button
              onClick={() => acceptRequest(index)}
              style={{
                background: "#22c55e",
                color: "white",
                border: "none",
                padding: "10px 20px",
                marginRight: "10px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              ✅ Accept
            </button>

            <button
              onClick={() => rejectRequest(index)}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              ❌ Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Requests;