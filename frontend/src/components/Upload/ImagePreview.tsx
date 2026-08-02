interface Props {
  image: string;
}

export default function ImagePreview({ image }: Props) {
  if (!image)
    return (
      <div className="h-72 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
        No image selected
      </div>
    );

  return (
    <img
      src={image}
      alt="preview"
      className="rounded-2xl h-72 w-full object-cover"
    />
  );
}