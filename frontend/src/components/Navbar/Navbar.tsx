import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm border-b">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <h1 className="text-3xl font-bold text-blue-600">
          HistoricVision AI
        </h1>

        <div className="flex gap-8 text-lg">

          <Link to="/home">Home</Link>

          <Link to="/explore">Explore</Link>

          <Link to="/prediction">Prediction</Link>

          <Link to="/chat">AI Chat</Link>

          <Link to="/nearby">Nearby</Link>

          <Link to="/planner">Planner</Link>

          <Link to="/profile">Profile</Link>

        </div>

      </div>

    </nav>
  );
}