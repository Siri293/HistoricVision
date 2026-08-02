import { Bell, User, Search } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">

        <h1 className="text-3xl font-bold text-blue-600">
          HistoricVision AI
        </h1>

        <div className="flex items-center gap-5">

          <div className="relative">
            <Search
              className="absolute left-4 top-3 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search monuments..."
              className="w-96 pl-11 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <Bell size={25} />

          <User size={25} />

        </div>

      </div>
    </header>
  );
}