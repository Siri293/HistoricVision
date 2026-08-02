const monuments = [
  "Taj Mahal",
  "Charminar",
  "Hampi",
  "Konark",
  "Ajanta",
  "Ellora",
  "Qutub Minar",
  "Red Fort",
];

export default function TrendingSearches() {
  return (
    <div className="max-w-6xl mx-auto mt-8">

      <h2 className="text-xl font-bold mb-5">
        🔥 Trending Searches
      </h2>

      <div className="flex flex-wrap gap-4">

        {monuments.map((m) => (

          <button
            key={m}
            className="
            px-5
            py-2
            rounded-full
            bg-blue-50
            hover:bg-blue-600
            hover:text-white
            transition
            "
          >
            {m}
          </button>

        ))}

      </div>

    </div>
  );
}