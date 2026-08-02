import {
  Bot,
  Map,
  Camera,
  History,
  Route,
  Star,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function FeatureGrid() {
  return (
    <section className="max-w-7xl mx-auto mt-20">

      <h2 className="text-4xl font-bold mb-10">
        Explore with AI
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <FeatureCard
          title="AI Recognition"
          description="Upload any monument image and identify it instantly."
          icon={<Camera size={40} />}
        />

        <FeatureCard
          title="AI Guide"
          description="Chat with AI and learn fascinating stories."
          icon={<Bot size={40} />}
        />

        <FeatureCard
          title="Nearby Places"
          description="Find monuments around your current location."
          icon={<Map size={40} />}
        />

        <FeatureCard
          title="History"
          description="Explore timelines and architecture."
          icon={<History size={40} />}
        />

        <FeatureCard
          title="Trip Planner"
          description="Generate AI itineraries."
          icon={<Route size={40} />}
        />

        <FeatureCard
          title="Favorites"
          description="Save your favorite monuments."
          icon={<Star size={40} />}
        />

      </div>

    </section>
  );
}