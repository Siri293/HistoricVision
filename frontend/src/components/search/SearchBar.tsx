import {
  Search,
  Camera,
  ImagePlus,
  Mic
} from "lucide-react";

export default function SearchBar() {
  return (
    <div className="max-w-5xl mx-auto mt-12">

      <div className="
      flex
      items-center
      rounded-full
      bg-white
      shadow-xl
      border
      border-gray-200
      px-6
      py-4
      transition
      hover:shadow-2xl
      ">

        <Search className="text-blue-600" size={24} />

        <input
          type="text"
          placeholder="Search any monument..."
          className="
          flex-1
          px-4
          outline-none
          text-lg
          bg-transparent
          "
        />

        <button className="p-3 rounded-full hover:bg-blue-100">
          <Mic />
        </button>

        <button className="p-3 rounded-full hover:bg-blue-100">
          <Camera />
        </button>

        <button className="p-3 rounded-full hover:bg-blue-100">
          <ImagePlus />
        </button>

      </div>

    </div>
  );
}