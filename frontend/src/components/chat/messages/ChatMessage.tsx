interface Props {
  text: string;
  user: boolean;
}

export default function ChatMessage({
  text,
  user,
}: Props) {
  return (
    <div
      className={`flex mb-5 ${
        user ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-xl px-5 py-3 rounded-3xl ${
          user
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-black"
        }`}
      >
        {text}
      </div>
    </div>
  );
}