export default function Navbar() {
  return (
    <nav className="w-full h-20 bg-white shadow-sm flex items-center justify-between px-10">
      <h1 className="text-2xl font-bold text-blue-700">
        HistoricVision AI
      </h1>

      <div className="flex gap-8">
        <a href="/home">Home</a>
        <a href="/explore">Explore</a>
        <a href="/chat">AI Chat</a>
        <a href="/nearby">Nearby</a>
        <a href="/planner">Planner</a>
      </div>
    </nav>
  );
}