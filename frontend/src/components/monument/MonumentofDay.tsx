export default function MonumentOfDay() {
  return (
    <section className="max-w-7xl mx-auto mt-20">

      <div
        className="
        rounded-3xl
        bg-gradient-to-r
        from-yellow-100
        to-orange-100
        p-10
        shadow-xl
        "
      >
        <p className="text-blue-600 font-semibold">
          Monument of the Day
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Taj Mahal
        </h2>

        <p className="mt-4 text-gray-700 max-w-3xl">
          One of the Seven Wonders of the World, built by
          Shah Jahan as a symbol of eternal love.
        </p>

        <button
          className="
          mt-8
          bg-blue-600
          text-white
          px-8
          py-3
          rounded-full
          hover:bg-blue-700
          transition
          "
        >
          Explore →
        </button>

      </div>

    </section>
  );
}