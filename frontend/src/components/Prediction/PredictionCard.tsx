import SectionCard from "../Common/SectionCard";
import type { PredictionResponse } from "../../types/prediction";

interface Props {
  prediction: PredictionResponse | null;
}

export default function PredictionCard({ prediction }: Props) {
  return (
    <SectionCard title="🏛 Prediction">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-xl p-6">
          <h3 className="text-gray-500">Prediction</h3>

          <p className="text-2xl font-bold mt-3">
            {prediction?.monument ?? "--"}
          </p>
        </div>

        <div className="bg-green-50 rounded-xl p-6">
          <h3 className="text-gray-500">Confidence</h3>

          <p className="text-2xl font-bold mt-3">
            {prediction
              ? `${(prediction.confidence * 100).toFixed(2)}%`
              : "--"}
          </p>
        </div>

        <div className="bg-purple-50 rounded-xl p-6">
          <h3 className="text-gray-500">Status</h3>

          <p className="text-2xl font-bold mt-3">
            {prediction ? "Completed" : "Waiting"}
          </p>
        </div>
      </div>
    </SectionCard>
  );
}