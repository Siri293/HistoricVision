export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between">

        <h1 className="text-3xl font-bold text-blue-900">

            🏛 HistoricVision

        </h1>

        <div className="space-x-8">

          <button>Home</button>

          <button>About</button>

          <button>Features</button>

        </div>

      </div>

    </nav>
  );
}