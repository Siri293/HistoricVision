import type { PredictionResponse } from "../../types/prediction";

interface Props {
  prediction: PredictionResponse | null;
}

export default function PredictionResult({ prediction }: Props) {
  if (!prediction) return null;

  return (
    <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-4xl font-bold">
        {prediction.monument}
      </h2>

      <p className="text-blue-600 font-semibold mt-3">
        Confidence : {prediction.confidence}%
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div>
          <b>Country</b>
          <p>{prediction.country}</p>
        </div>

        <div>
          <b>State</b>
          <p>{prediction.state}</p>
        </div>

        <div>
          <b>Architecture</b>
          <p>{prediction.architecture}</p>
        </div>

        <div>
          <b>Dynasty</b>
          <p>{prediction.dynasty}</p>
        </div>

        <div>
          <b>Religion</b>
          <p>{prediction.religion}</p>
        </div>

        <div>
          <b>UNESCO</b>
          <p>{prediction.unesco ? "Yes" : "No"}</p>
        </div>

      </div>

      <div className="mt-10">

        <h3 className="text-2xl font-bold">
          History
        </h3>

        <p className="mt-4 text-gray-700">
          {prediction.history}
        </p>

      </div>

    </div>
  );
}