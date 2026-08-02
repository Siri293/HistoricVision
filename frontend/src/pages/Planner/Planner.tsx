import { useState } from "react";
import { generatePlan } from "../../services/planner";

export default function Planner() {
  const [location, setLocation] = useState("");
  const [days, setDays] = useState(2);
  const [budget, setBudget] = useState("Medium");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!location.trim()) {
      alert("Please enter a location.");
      return;
    }

    try {
      setLoading(true);

      const result = await generatePlan(
        location,
        days,
        budget
      );

      setPlan(result);
    } catch (error) {
      console.error(error);
      alert("Unable to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] py-10">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-4xl font-bold mb-2">
          AI Historical Trip Planner
        </h1>

        <p className="text-gray-600 mb-8">
          Generate an AI itinerary powered by Ollama.
        </p>

        <div className="space-y-5">

          <div>
            <label className="block font-semibold mb-2">
              Destination
            </label>

            <input
              type="text"
              placeholder="Example: Hyderabad"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Number of Days
            </label>

            <input
              type="number"
              min={1}
              value={days}
              onChange={(e) =>
                setDays(Number(e.target.value))
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Budget
            </label>

            <select
              value={budget}
              onChange={(e) =>
                setBudget(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            {loading ? "Generating..." : "Generate AI Plan"}
          </button>

        </div>

        {plan && (
          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-4">
              Your AI Travel Plan
            </h2>

            <div className="bg-gray-100 rounded-xl p-6 whitespace-pre-wrap leading-8">
              {plan}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}