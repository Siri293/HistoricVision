import { Link } from "react-router-dom";
import {
  Camera,
  MessageCircle,
  MapPin,
  Route,
  Heart,
} from "lucide-react";

const actions = [
  {
    title: "AI Prediction",
    icon: Camera,
    color: "bg-blue-500",
    link: "/prediction",
  },
  {
    title: "AI Chat",
    icon: MessageCircle,
    color: "bg-purple-500",
    link: "/chat",
  },
  {
    title: "Nearby",
    icon: MapPin,
    color: "bg-green-500",
    link: "/nearby",
  },
  {
    title: "Planner",
    icon: Route,
    color: "bg-orange-500",
    link: "/planner",
  },
  {
    title: "Favorites",
    icon: Heart,
    color: "bg-red-500",
    link: "/profile",
  },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
      {actions.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            to={item.link}
            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
          >
            <div
              className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}
            >
              <Icon size={28} />
            </div>

            <h3 className="mt-5 text-xl font-bold">
              {item.title}
            </h3>
          </Link>
        );
      })}
    </div>
  );
}