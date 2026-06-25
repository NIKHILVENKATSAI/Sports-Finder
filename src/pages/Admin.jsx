import { useEffect, useState } from "react";

function Admin() {
  const [players, setPlayers] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const savedPlayers =
      JSON.parse(localStorage.getItem("players")) || [];

    const savedRequests =
      JSON.parse(localStorage.getItem("requests")) || [];

    setPlayers(savedPlayers);
    setRequests(savedRequests);
  }, []);

  const deletePlayers = () => {
    localStorage.removeItem("players");
    setPlayers([]);
    alert("All Players Deleted!");
  };

  const deleteRequests = () => {
    localStorage.removeItem("requests");
    setRequests([]);
    alert("All Requests Deleted!");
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
          marginBottom: "30px",
        }}
      >
        Admin Panel
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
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
          <h2>{players.length}</h2>
          <p>Total Players</p>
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
          <h2>{requests.length}</h2>
          <p>Total Requests</p>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "40px",
        }}
      >
        <button
          onClick={deletePlayers}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "12px 20px",
            marginRight: "10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Delete All Players
        </button>

        <button
          onClick={deleteRequests}
          style={{
            background: "orange",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Delete All Requests
        </button>
      </div>
    </div>
  );
}

export default Admin;