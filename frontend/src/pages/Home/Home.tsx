import { useNavigate } from "react-router-dom";

import Hero from "../../components/hero/Hero";
import FeatureGrid from "../../components/features/FeatureGrid";
import MonumentOfDay from "../../components/monument/MonumentOfDay";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FDFBF6]">

      <Hero />

      <FeatureGrid />

      <MonumentOfDay />

      <div className="max-w-7xl mx-auto px-8 py-12">

        <button
          onClick={() => navigate("/prediction")}
          className="w-full rounded-xl bg-blue-600 py-4 text-xl font-semibold text-white hover:bg-blue-700 transition"
        >
          Analyze Image
        </button>

      </div>

    </div>
  );
}