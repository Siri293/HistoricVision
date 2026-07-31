import SectionCard from "../Common/SectionCard";
import type { PredictionResponse } from "../../types/prediction";

interface Props {
  prediction: PredictionResponse | null;
}

export default function Planner({ prediction }: Props) {
  const metadata = prediction?.metadata;

  if (!prediction || !metadata) {
    return (
      <SectionCard title="🗺 AI Trip Planner">
        <div className="bg-gray-50 rounded-xl p-8 text-gray-500">
          Predict a monument to generate a trip plan.
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard title="🗺 AI Trip Planner">
      <div className="bg-gray-50 rounded-xl p-6 space-y-6">

        <h2 className="text-2xl font-bold">
          One-Day Trip to {prediction.monument}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <Info
            title="🕘 Opening Time"
            value={metadata.opening_time}
          />

          <Info
            title="⏳ Recommended Duration"
            value={metadata.visit_duration}
          />

          <Info
            title="🌤 Best Season"
            value={metadata.best_time}
          />

          <Info
            title="✈ Nearest Airport"
            value={metadata.nearest_airport}
          />

        </div>

        <div className="rounded-xl bg-white p-5">
          <h3 className="font-semibold mb-3">
            Suggested Itinerary
          </h3>

          <ul className="space-y-3">

            <li>08:00 – Start your journey</li>

            <li>
              {metadata.opening_time} – Arrive at {prediction.monument}
            </li>

            <li>
              Explore the monument for {metadata.visit_duration}
            </li>

            <li>Lunch Break</li>

            <li>
              Visit nearby attractions:
            </li>

            <ul className="list-disc pl-6">

              {(metadata.nearby_places || []).map(
                (place: string, index: number) => (
                  <li key={index}>{place}</li>
                )
              )}

            </ul>

            <li>Return in the evening</li>

          </ul>

        </div>

      </div>
    </SectionCard>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value?: string;
}) {
  return (
    <div className="bg-white rounded-xl p-4">
      <div className="font-semibold">{title}</div>
      <div className="mt-2 text-gray-600">
        {value || "--"}
      </div>
    </div>
  );
}