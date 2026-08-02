import { Send } from "lucide-react";

interface Props {
  onClick: () => void;
}

export default function SendButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full transition"
    >
      <Send size={20} />
    </button>
  );
}