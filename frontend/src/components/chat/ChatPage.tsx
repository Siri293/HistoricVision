import { useState } from "react";
import { askAI } from "../../services/chat";
import ChatWindow from "./messages/ChatWindow";
import ChatInput from "./input/ChatInput";
import SuggestionGrid from "./suggestions/SuggestionGrid";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Ask me anything about historical monuments.",
    },
  ]);

  async function sendMessage(message: string) {
  if (!message.trim()) return;

  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      text: message,
    },
  ]);

  try {
    const reply = await askAI(message);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: reply,
      },
    ]);
  } catch (error) {
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: "Unable to connect to AI server.",
      },
    ]);

    console.error(error);
  }
}

  return (
    <div className="max-w-6xl mx-auto py-20">
      <h1 className="text-5xl font-bold">
        HistoricVision AI Assistant
      </h1>

      <p className="text-gray-600 mt-3">
        Ask anything about monuments, history or travel.
      </p>

      <SuggestionGrid />

      <ChatWindow messages={messages} />

      <ChatInput onSend={sendMessage} />
    </div>
  );
}