import {
  Camera,
  Bot,
  MapPinned,
  Route,
  BookOpen,
  Headphones,
  Star,
  User,
} from "lucide-react";

import DashboardCard from "./DashboardCard";

export default function CardGrid() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

      <DashboardCard
        title="AI Recognition"
        description="Identify monuments using AI."
        icon={<Camera size={30} />}
        color="bg-blue-600"
      />

      <DashboardCard
        title="AI Chat"
        description="Talk with HistoricVision AI."
        icon={<Bot size={30} />}
        color="bg-purple-600"
      />

      <DashboardCard
        title="Nearby"
        description="Discover monuments nearby."
        icon={<MapPinned size={30} />}
        color="bg-green-600"
      />

      <DashboardCard
        title="Planner"
        description="Generate AI trips."
        icon={<Route size={30} />}
        color="bg-orange-600"
      />

      <DashboardCard
        title="History"
        description="Explore historical timelines."
        icon={<BookOpen size={30} />}
        color="bg-red-600"
      />

      <DashboardCard
        title="Audio Guide"
        description="Listen to AI narration."
        icon={<Headphones size={30} />}
        color="bg-pink-600"
      />

      <DashboardCard
        title="Favorites"
        description="Saved monuments."
        icon={<Star size={30} />}
        color="bg-yellow-500"
      />

      <DashboardCard
        title="Profile"
        description="Manage your account."
        icon={<User size={30} />}
        color="bg-slate-700"
      />

    </div>
  );
}