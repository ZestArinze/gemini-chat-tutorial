"use client";

import { ChatMessage, ChatRequest, ChatResponse } from "@/app/types";
import { Bot, Send, User } from "lucide-react";
import { useState } from "react";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, userMessage];

    const payload: ChatRequest = {
      message: input,
      history: updatedMessages,
    };

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const data: ChatResponse = await res.json();

      if (!res.ok) throw new Error(data.reply || "Error");

      setMessages((prev) => [...prev, { role: "model", content: data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "model", content: "⚠️ Something went wrong. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0e11] text-gray-200 flex flex-col items-center justify-between">
      <div className="w-full max-w-2xl flex flex-col p-4 flex-1 overflow-y-auto">
        <h1 className="text-2xl font-semibold mb-4 text-center text-white flex items-center justify-center gap-2">
          <Bot className="w-5 h-5 text-blue-400" />
          Gemini AI Chat
        </h1>

        <div className="space-y-4 overflow-y-auto flex-1">
          {messages.map((msg, i) => (
            <div
              key={`${msg.role}-${i}`}
              className={`flex items-start gap-3 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "model" && (
                <div className="p-2 bg-blue-900/40 rounded-full">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
              )}

              <div
                className={`p-3 rounded-2xl max-w-[80%] shadow-sm ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-[#1a1a1f] text-gray-100 rounded-bl-none"
                }`}
              >
                {msg.content}
              </div>

              {msg.role === "user" && (
                <div className="p-2 bg-gray-700/60 rounded-full">
                  <User className="w-4 h-4 text-gray-300" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="text-gray-400 italic text-sm mt-2">Thinking...</div>
          )}
        </div>
      </div>

      <div className="w-full max-w-2xl p-4 bg-[#16161a] border-t border-gray-800 flex items-center gap-2">
        <input
          type="text"
          value={input}
          placeholder="Ask Gemini something..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 bg-[#1e1e23] border border-gray-700 rounded-xl px-4 py-2 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
