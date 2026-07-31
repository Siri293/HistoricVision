import { useState } from "react";
import SectionCard from "../Common/SectionCard";
import api from "../../services/api";

interface Props {
  monument: string;
}

interface Message {
  role: "user" | "assistant";
  text: string;
}

export default function ChatPanel({ monument }: Props) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function askQuestion() {
    if (!question.trim()) return;

    if (!monument) {
      alert("Please predict a monument first.");
      return;
    }

    const userMessage: Message = {
      role: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await api.post("/chat", {
        monument,
        question,
      });

      const aiMessage: Message = {
        role: "assistant",
        text: response.data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, I couldn't answer that question.",
        },
      ]);
    }

    setQuestion("");
    setLoading(false);
  }

  return (
    <SectionCard title="💬 Ask HistoricVision">
      <div className="flex flex-col gap-4">

        <div className="h-80 overflow-y-auto rounded-xl bg-gray-100 p-4 space-y-3">

          {messages.length === 0 && (
            <p className="text-gray-500">
              Ask anything about the detected monument.
            </p>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`rounded-xl p-3 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white ml-10"
                  : "bg-white mr-10"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="bg-white rounded-xl p-3 mr-10">
              🤖 HistoricVision is thinking...
            </div>
          )}
        </div>

        <div className="flex gap-2">

          <input
            className="flex-1 border rounded-xl p-3"
            value={question}
            placeholder="Ask about this monument..."
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askQuestion();
              }
            }}
          />

          <button
            onClick={askQuestion}
            className="bg-blue-600 text-white px-6 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>
    </SectionCard>
  );
}