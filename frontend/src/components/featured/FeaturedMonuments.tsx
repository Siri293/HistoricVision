const monuments = [
  "Taj Mahal",
  "Charminar",
  "Hampi",
  "Konark",
];

export default function FeaturedMonuments() {
  return (
    <section className="max-w-7xl mx-auto mt-20">

      <h2 className="text-4xl font-bold mb-8">
        Featured Monuments
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {monuments.map((item) => (
          <div
            key={item}
            className="
            rounded-3xl
            bg-white
            shadow-lg
            overflow-hidden
            hover:shadow-2xl
            transition
            "
          >
            <div className="h-48 bg-gray-200"></div>

            <div className="p-5">
              <h3 className="text-xl font-bold">
                {item}
              </h3>

              <p className="text-gray-600 mt-2">
                UNESCO Heritage Site
              </p>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}