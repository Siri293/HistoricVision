import ChatMessage from "./ChatMessage";

interface Message {
  role: string;
  text: string;
}

interface Props {
  messages: Message[];
}

export default function ChatWindow({ messages }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 h-[500px] overflow-y-auto mt-8">

      {messages.map((message, index) => (
        <ChatMessage
          key={index}
          text={message.text}
          user={message.role === "user"}
        />
      ))}

    </div>
  );
}