import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import FindPlayers from "./pages/FindPlayers";
import AddPlayer from "./pages/AddPlayer";
import Requests from "./pages/Requests";
import Dashboard from "./pages/Dashboard";
import Community from "./pages/Community";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import Match from "./pages/Match";
import Leaderboard from "./pages/Leaderboard";
import Notifications from "./pages/Notifications";
import Teammates from "./pages/Teammates";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/findplayers" element={<FindPlayers />} />
        <Route path="/addplayer" element={<AddPlayer />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/community" element={<Community />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/editprofile" element={<EditProfile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/match" element={<Match />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route
          path="/notifications"
          element={<Notifications />}
        />
        <Route
          path="/teammates"
          element={<Teammates />}
        />
      </Routes>
    </>
  );
}

export default App;