import { useEffect, useState } from "react";

function Dashboard() {
  const [totalPlayers, setTotalPlayers] = useState(0);
  const [totalRequests, setTotalRequests] = useState(0);

  useEffect(() => {
    const players =
      JSON.parse(localStorage.getItem("players")) || [];

    const requests =
      JSON.parse(localStorage.getItem("requests")) || [];

    setTotalPlayers(players.length);
    setTotalRequests(requests.length);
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
          marginBottom: "40px",
        }}
      >
        Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "30px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>{totalPlayers}</h2>
          <p>Total Players</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "30px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h2>{totalRequests}</h2>
          <p>Total Requests</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;