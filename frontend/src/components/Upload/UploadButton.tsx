interface Props {
  onSelect: (file: File) => void;
}

export default function UploadButton({ onSelect }: Props) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length) return;

    onSelect(e.target.files[0]);
  }

  return (
    <label className="cursor-pointer">
      <input
        type="file"
        hidden
        accept="image/*"
        onChange={handleChange}
      />

      <div className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl font-semibold text-center">
        Upload Monument Image
      </div>
    </label>
  );
}