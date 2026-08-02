import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";

import Login from "../pages/Login/Login";
import Home from "../pages/Home/Home";
import Prediction from "../pages/Prediction/Prediction";
import Chat from "../pages/Chat/Chat";
import Nearby from "../pages/Nearby/Nearby";
import Planner from "../pages/Planner/Planner";
import Profile from "../pages/Profile/Profile";
import Explore from "../pages/Explore/Explore";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Dashboard />} />
      <Route path="/prediction" element={<Prediction />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/nearby" element={<Nearby />} />
      <Route path="/planner" element={<Planner />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/explore" element={<Explore />} />
    </Routes>
  );
}