import { Camera, Upload } from "lucide-react";

export default function UploadBox() {
  return (
    <div className="border-2 border-dashed rounded-3xl p-20 text-center bg-white shadow-lg">

      <Upload
        size={70}
        className="mx-auto text-blue-600"
      />

      <h2 className="text-3xl font-bold mt-6">
        Upload Monument Image
      </h2>

      <p className="mt-3 text-gray-500">
        Drag & Drop or Click Below
      </p>

      <div className="flex justify-center gap-6 mt-10">

        <button className="bg-blue-600 text-white px-8 py-4 rounded-full">

          <Upload className="inline mr-2"/>

          Upload

        </button>

        <button className="border px-8 py-4 rounded-full">

          <Camera className="inline mr-2"/>

          Camera

        </button>

      </div>

    </div>
  );
}