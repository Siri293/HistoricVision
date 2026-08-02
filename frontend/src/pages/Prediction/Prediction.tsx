import { useState } from "react";
import api from "../../services/api";

export default function Prediction() {
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const analyzeImage = async () => {
    if (!image) {
      alert("Please select an image.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", image);

     const response = await api.post("/predict", formData);

      console.log(response.data);

const history = JSON.parse(
  localStorage.getItem("recent_predictions") || "[]"
);

history.unshift({
  monument: response.data.monument,
  confidence: response.data.confidence,
  time: new Date().toLocaleString(),
});

// Keep only latest 5 predictions
localStorage.setItem(
  "recent_predictions",
  JSON.stringify(history.slice(0, 5))
);

setResult(response.data);
    } catch (err) {
      console.error(err);
      alert("Prediction failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF6] py-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-2">
          AI Monument Recognition
        </h1>

        <p className="text-gray-600 mb-8">
          Upload any historical monument image.
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files) {
                setImage(e.target.files[0]);
              }
            }}
          />

          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="mt-6 rounded-xl max-h-80"
            />
          )}

          <button
            onClick={analyzeImage}
            disabled={loading}
            className="mt-8 w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700"
          >
            {loading ? "Analyzing..." : "Analyze Image"}
          </button>

          {result && (
            <div className="mt-10 rounded-xl bg-gray-100 p-6">

              <h2 className="text-3xl font-bold mb-6">
                Prediction Result
              </h2>

              <p className="mb-2">
                <strong>Monument:</strong> {result.monument}
              </p>

              <p className="mb-2">
                <strong>Confidence:</strong>{" "}
                {(result.confidence * 100).toFixed(2)}%
              </p>

              <hr className="my-6" />

              <h3 className="text-xl font-semibold mb-3">
                AI Description
              </h3>

              <p className="text-gray-700">
                {result.ai_response}
              </p>
              {result.wikipedia && (
  <>
    <hr className="my-6" />

    <h3 className="text-xl font-semibold mb-4">
      📖 Wikipedia Information
    </h3>

    <div className="bg-white rounded-xl shadow p-5">

      <h4 className="text-lg font-bold mb-3">
        {result.wikipedia.title}
      </h4>

      <p className="text-gray-700 leading-7 whitespace-pre-line">
        {result.wikipedia.summary}
      </p>

      <div className="mt-5">
        <a
          href={result.wikipedia.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          Read Full Article on Wikipedia →
        </a>
      </div>

      {result.wikipedia.sections &&
        result.wikipedia.sections.length > 0 && (
          <>
            <h4 className="text-lg font-semibold mt-6 mb-3">
              Main Sections
            </h4>

            <div className="flex flex-wrap gap-2">
              {result.wikipedia.sections.map(
                (section: string, index: number) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {section}
                  </span>
                )
              )}
            </div>
          </>
        )}

    </div>
  </>
)}

              {result.metadata && (
                <>
                  <hr className="my-6" />

                  <h3 className="text-xl font-semibold mb-4">
                    Monument Details
                  </h3>

                  <div className="grid grid-cols-2 gap-4">

                    <p>
                      <strong>Country:</strong>{" "}
                      {result.metadata.country}
                    </p>

                    <p>
                      <strong>State:</strong>{" "}
                      {result.metadata.state}
                    </p>

                    <p>
                      <strong>City:</strong>{" "}
                      {result.metadata.city}
                    </p>

                    <p>
                      <strong>Built By:</strong>{" "}
                      {result.metadata.built_by}
                    </p>

                    <p>
                      <strong>Year Built:</strong>{" "}
                      {result.metadata.year_built}
                    </p>

                    <p>
                      <strong>UNESCO:</strong>{" "}
                      {result.metadata.unesco_status}
                    </p>

                  </div>
                </>
              )}

              {result.top_predictions && (
                <>
                  <hr className="my-6" />

                  <h3 className="text-xl font-semibold mb-4">
                    Top Predictions
                  </h3>

                  <div className="space-y-2">

                    {result.top_predictions.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex justify-between bg-white rounded-lg p-3 shadow"
                      >
                        <span>{item.monument}</span>

                        <span>{item.confidence}%</span>
                      </div>
                    ))}

                  </div>
                </>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}