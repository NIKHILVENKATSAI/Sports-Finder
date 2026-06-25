import { useState } from "react";

function Match() {
  const [game, setGame] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [playersNeeded, setPlayersNeeded] = useState("");

  const [matches, setMatches] = useState(
    JSON.parse(localStorage.getItem("matches")) || []
  );

  const createMatch = (e) => {
    e.preventDefault();

    const newMatch = {
      game,
      location,
      date,
      time,
      playersNeeded,
      joined: 1,
    };

    const updatedMatches = [...matches, newMatch];

    setMatches(updatedMatches);

    localStorage.setItem(
      "matches",
      JSON.stringify(updatedMatches)
    );

    alert("Match Created Successfully!");

    setGame("");
    setLocation("");
    setDate("");
    setTime("");
    setPlayersNeeded("");
  };

  const joinMatch = (index) => {
    const updatedMatches = [...matches];

    if (
      updatedMatches[index].joined <
      updatedMatches[index].playersNeeded
    ) {
      updatedMatches[index].joined += 1;

      setMatches(updatedMatches);

      localStorage.setItem(
        "matches",
        JSON.stringify(updatedMatches)
      );

      alert("Joined Match Successfully!");
    } else {
      alert("Match Full!");
    }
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
        Create Match ⚽
      </h1>

      <form
        onSubmit={createMatch}
        style={{
          maxWidth: "500px",
          margin: "auto",
          background: "#1e293b",
          padding: "25px",
          borderRadius: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Game"
          value={game}
          onChange={(e) => setGame(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="number"
          placeholder="Players Needed"
          value={playersNeeded}
          onChange={(e) => setPlayersNeeded(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Create Match
        </button>
      </form>

      <h2
        style={{
          textAlign: "center",
          marginTop: "40px",
        }}
      >
        Upcoming Matches
      </h2>

      {matches.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>
          No Matches Available
        </h3>
      ) : (
        matches.map((match, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "20px",
              margin: "20px auto",
              maxWidth: "500px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h3>🏏 {match.game}</h3>

            <p>📍 {match.location}</p>

            <p>📅 {match.date}</p>

            <p>🕒 {match.time}</p>

            <p>
              👥 {match.joined}/{match.playersNeeded}
            </p>

            <button
              onClick={() => joinMatch(index)}
              style={{
                background: "green",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Join Match
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Match;