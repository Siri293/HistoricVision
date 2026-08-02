import {
    Search,
    Mic,
    Camera,
    Upload
} from "lucide-react";

export default function SearchInput() {
    return (
        <div className="w-full max-w-5xl bg-white rounded-full shadow-xl flex items-center px-6 py-3">

            <Search size={24} className="text-gray-500"/>

            <input
                className="flex-1 px-4 outline-none text-lg"
                placeholder="Search any monument..."
            />

            <button className="mx-2">
                <Mic size={22}/>
            </button>

            <button className="mx-2">
                <Camera size={22}/>
            </button>

            <button className="mx-2">
                <Upload size={22}/>
            </button>

        </div>
    );
}