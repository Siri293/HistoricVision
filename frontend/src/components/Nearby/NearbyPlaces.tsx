import SectionCard from "../Common/SectionCard";
import type { PredictionResponse } from "../../types/prediction";

interface Props {
  prediction: PredictionResponse | null;
}

export default function NearbyPlaces({ prediction }: Props) {
  const places = prediction?.metadata?.nearby_places || [];

  return (
    <SectionCard title="📍 Nearby Attractions">
      {places.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-6 text-gray-500">
          Predict a monument to view nearby attractions.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {places.map((place: string, index: number) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-5 border hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg">{place}</h3>

              <p className="text-sm text-gray-500 mt-2">
                Popular tourist attraction near the detected monument.
              </p>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  );
}