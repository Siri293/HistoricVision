import { useState } from "react";
import api from "../../services/api";

interface NearbyPlace {
  name: string;
  type: string;
  latitude: number;
  longitude: number;
}

export default function Nearby() {
  const [monument, setMonument] = useState("");
  const [places, setPlaces] = useState<NearbyPlace[]>([]);
  const [loading, setLoading] = useState(false);

  async function searchNearby() {
    if (!monument.trim()) return;

    setLoading(true);

    try {
      const response = await api.get(
  `/nearby/${encodeURIComponent(monument)}`
);

console.log("Backend Response:", response.data);
console.log("Nearby Places:", response.data.nearby_places);

setPlaces(response.data.nearby_places);
    } catch (err) {
      console.log(err);
      setPlaces([]);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] p-10">

      <h1 className="text-5xl font-bold">
        Nearby Attractions
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Search any monument in the world.
      </p>

      <div className="flex gap-4 mb-10">

        <input
          className="flex-1 rounded-xl border p-4 text-lg shadow-sm"
          placeholder="Search monument (Example: Taj Mahal)"
          value={monument}
          onChange={(e) => setMonument(e.target.value)}
        />

        <button
          onClick={searchNearby}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl"
        >
          Search
        </button>

      </div>

      {loading && (
        <h2 className="text-xl font-semibold">
          Searching nearby places...
        </h2>
      )}

      {!loading && places.length > 0 && (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {places.map((place, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <h2 className="text-2xl font-bold">
                {place.name}
              </h2>

              <p className="mt-2 text-gray-500">
                {place.type}
              </p>

              <button
                className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg"
                onClick={() =>
                  window.open(
                    `https://www.google.com/maps?q=${place.latitude},${place.longitude}`,
                    "_blank"
                  )
                }
              >
                Open in Google Maps
              </button>

            </div>

          ))}

        </div>

      )}

      {!loading && monument !== "" && places.length === 0 && (

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-semibold">
            No nearby attractions found.
          </h2>

        </div>

      )}

    </div>
  );
}