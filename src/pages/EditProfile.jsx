import { useState } from "react";

function EditProfile() {
  const [name, setName] = useState(
    localStorage.getItem("profileName") || ""
  );

  const [email, setEmail] = useState(
    localStorage.getItem("profileEmail") || ""
  );

  const [phone, setPhone] = useState(
    localStorage.getItem("profilePhone") || ""
  );

  const [image, setImage] = useState(
    localStorage.getItem("profileImage") || ""
  );

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    localStorage.setItem("profileName", name);
    localStorage.setItem("profileEmail", email);
    localStorage.setItem("profilePhone", phone);
    localStorage.setItem("profileImage", image);

    alert("Profile Updated Successfully!");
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
      <div
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "15px",
          width: "400px",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          Edit Profile
        </h1>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
          }}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
          }}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
          }}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          style={{
            marginTop: "15px",
          }}
        />

        <button
          onClick={saveProfile}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}

export default EditProfile;