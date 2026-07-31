import SectionCard from "../Common/SectionCard";
import type { PredictionResponse } from "../../types/prediction";

interface Props {
  prediction: PredictionResponse | null;
}

export default function AIExplanation({ prediction }: Props) {
  if (!prediction) {
    return (
      <SectionCard title="🤖 AI Explanation">
        <div className="bg-gray-50 rounded-xl p-6">
          <p className="text-gray-500">
            Upload an image to receive an AI-generated explanation.
          </p>
        </div>
      </SectionCard>
    );
  }

  const explanation = prediction.ai_response
    ? prediction.ai_response.replace(/\\n/g, "\n")
    : "No explanation available.";

  return (
    <SectionCard title="🤖 AI Explanation">
      <div className="space-y-6">

        {/* AI Explanation */}
        <div className="bg-gray-50 rounded-xl p-6">
          <p className="leading-8 whitespace-pre-wrap text-gray-700">
            {explanation}
          </p>
        </div>

        {/* Sources */}
        {prediction.sources &&
          prediction.sources.length > 0 && (
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-3">
                📚 Sources Used
              </h3>

              <ul className="space-y-2">
                {prediction.sources.map((source: any, index: number) => (
                  <li
                    key={index}
                    className="flex justify-between border-b pb-2"
                  >
                    <span>{source.title}</span>

                    <span className="text-sm text-gray-500">
                      Score: {(source.score * 100).toFixed(1)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>
    </SectionCard>
  );
}