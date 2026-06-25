function Hero() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h1>Find Your Perfect Sports Partner</h1>

      <p>
        Connect with nearby players for Chess, Carrom,
        Badminton, Table Tennis and more.
      </p>

      <button
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Find Players
      </button>
    </div>
  );
}

export default Hero;