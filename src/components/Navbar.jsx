import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        borderBottom: "1px solid #374151",
      }}
    >
      <Link
        to="/"
        style={{
          color: "#60a5fa",
          textDecoration: "none",
          fontSize: "30px",
          fontWeight: "bold",
        }}
      >
        🏸 Sports Finder
      </Link>

      <div
        style={{
          display: "flex",
          gap: "18px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/findplayers"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Players
        </Link>

        <Link
          to="/match"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Matches
        </Link>

        <Link
          to="/community"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Community
        </Link>

        <Link
          to="/leaderboard"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Leaderboard
        </Link>

        <Link
          to="/requests"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Requests
        </Link>

        <Link
          to="/teammates"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          🤝 Teammates
        </Link>

        <Link
          to="/notifications"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          🔔 Notifications
        </Link>

        <Link
          to="/profile"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          👤 Profile
        </Link>

        <Link
          to="/register"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Register
        </Link>

        <Link
          to="/login"
          style={{
            background: "#2563eb",
            color: "white",
            padding: "10px 18px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;