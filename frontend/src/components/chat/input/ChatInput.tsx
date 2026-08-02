import { useState } from "react";
import { Paperclip, Mic } from "lucide-react";
import SendButton from "./SendButton";

interface Props {
  onSend: (message: string) => void;
}

export default function ChatInput({ onSend }: Props) {
  const [message, setMessage] = useState("");

  function send() {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  }

  return (
    <div className="bg-white rounded-full shadow flex items-center px-5 py-3 mt-6">

      <Paperclip className="cursor-pointer" />

      <input
        className="flex-1 px-4 outline-none"
        placeholder="Ask anything about monuments..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") send();
        }}
      />

      <Mic className="cursor-pointer mr-4" />

      <SendButton onClick={send} />

    </div>
  );
}