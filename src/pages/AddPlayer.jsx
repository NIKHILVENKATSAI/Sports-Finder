import { useState } from "react";

function AddPlayer() {
  const [name, setName] = useState("");
  const [game, setGame] = useState("");
  const [location, setLocation] = useState("");
  const [skill, setSkill] = useState("");
  const [availability, setAvailability] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPlayer = {
      name,
      game,
      location,
      skill,
      availability,
      phone,
      image,
    };

    const players =
      JSON.parse(localStorage.getItem("players")) || [];

    players.push(newPlayer);

    localStorage.setItem(
      "players",
      JSON.stringify(players)
    );

    alert("Player Added Successfully!");

    setName("");
    setGame("");
    setLocation("");
    setSkill("");
    setAvailability("");
    setPhone("");
    setImage("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "10px",
          width: "400px",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          Add Player
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          Find your perfect sports partner
        </p>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <input
          type="text"
          placeholder="Game"
          value={game}
          onChange={(e) => setGame(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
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
            marginTop: "10px",
          }}
        />

        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <option value="">Select Skill</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <option value="">Select Availability</option>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <label
          style={{
            display: "block",
            marginTop: "15px",
            marginBottom: "5px",
          }}
        >
          Profile Photo
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          style={{
            color: "white",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Player
        </button>
      </form>
    </div>
  );
}

export default AddPlayer;