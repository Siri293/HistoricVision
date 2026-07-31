import SectionCard from "../Common/SectionCard";

interface Props {
  preview: string;
  onImageSelect: (file: File) => void;
  onPredict: () => void;
  loading: boolean;
}

export default function UploadCard({
  preview,
  onImageSelect,
  onPredict,
  loading,
}: Props) {
  return (
    <SectionCard title="📷 Upload Monument">
      <div className="space-y-6">
        {/* Image Preview */}
        <div className="h-80 rounded-2xl border-2 border-dashed border-blue-400 overflow-hidden flex items-center justify-center bg-gray-50">
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center">
              <div className="text-6xl">📸</div>

              <p className="mt-4 text-gray-500">
                No Image Selected
              </p>

              <p className="text-sm text-gray-400 mt-2">
                JPG, JPEG or PNG
              </p>
            </div>
          )}
        </div>

        {/* File Input */}
        <input
          type="file"
          accept="image/*"
          className="w-full border rounded-lg p-3"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              onImageSelect(e.target.files[0]);
            }
          }}
        />

        {/* Predict Button */}
        <button
          onClick={onPredict}
          disabled={loading}
          className="w-full bg-blue-700 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Predicting..." : "Predict Monument"}
        </button>
      </div>
    </SectionCard>
  );
}