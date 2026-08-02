import { useEffect, useState } from "react";

interface Prediction {
  monument: string;
  confidence: number;
  time: string;
}

export default function RecentPredictions() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("recent_predictions");

    if (data) {
      setPredictions(JSON.parse(data));
    }
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-3xl font-bold mb-6">
        Recent Predictions
      </h2>

      {predictions.length === 0 ? (
        <p className="text-gray-500">
          No predictions yet.
        </p>
      ) : (
        <div className="space-y-4">

          {predictions.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border rounded-xl p-4 hover:bg-gray-50"
            >
              <div>
                <h3 className="font-bold text-lg">
                  {item.monument}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.time}
                </p>
              </div>

              <div className="font-semibold text-blue-600">
                {(item.confidence * 100).toFixed(2)}%
              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}