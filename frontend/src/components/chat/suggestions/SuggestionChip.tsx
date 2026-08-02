interface Props {
  title: string;
}

export default function SuggestionChip({
  title,
}: Props) {
  return (
    <button className="px-5 py-3 rounded-full bg-blue-100 hover:bg-blue-600 hover:text-white transition">
      {title}
    </button>
  );
}