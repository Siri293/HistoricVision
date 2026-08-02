export default function HeroButtons() {
  return (
    <div className="flex justify-center gap-5 mt-8">

      <button
        className="
        bg-blue-600
        text-white
        px-8
        py-4
        rounded-full
        hover:bg-blue-700
        transition
        "
      >
        Explore
      </button>

      <button
        className="
        border
        border-blue-600
        text-blue-600
        px-8
        py-4
        rounded-full
        hover:bg-blue-50
        transition
        "
      >
        Upload Monument
      </button>

    </div>
  );
}