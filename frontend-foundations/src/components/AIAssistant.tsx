"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import ToolPart from "./ToolPart";
export default function AIAssistant() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!input.trim()) return;

    await sendMessage({
      text: input,
    });

    setInput("");
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">AI Study Assistant</h1>
        <p className="mt-1 text-sm text-gray-500">
          Analyze your study tasks and get structured planning insights.
        </p>
      </div>

      <div className="min-h-[400px] space-y-4 rounded-xl border p-4">
        {messages.length === 0 && (
          <div className="flex min-h-[350px] items-center justify-center text-center text-gray-500">
            <div>
              <p className="font-medium">Ask me to analyze a study task.</p>
              <p className="mt-2 text-sm">
                Example: "Analyze my DBMS exam preparation for tomorrow."
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id}>
            <div className="mb-2 text-sm font-semibold">
              {message.role === "user" ? "You" : "AI Assistant"}
            </div>

            <div className="space-y-3">
              {message.parts.map((part, index) => {
  if (part.type === "text") {
    return (
      <div
        key={`${message.id}-text-${index}`}
        className="rounded-lg bg-gray-100 p-3 text-sm"
      >
        {part.text}
      </div>
    );
  }

  if (part.type.startsWith("tool-analyzeStudyTask")) {
    return (
      <ToolPart
        key={`${message.id}-tool-${index}`}
        part={part as any}
      />
    );
  }

  return null;
})}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Analyze a study task..."
          className="flex-1 rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2"
        />

        <button
          type="submit"
          disabled={status === "streaming" || !input.trim()}
          className="rounded-lg bg-black px-5 py-3 text-sm font-medium text-white disabled:opacity-50"
        >
          {status === "streaming" ? "Thinking..." : "Send"}
        </button>
      </form>
    </div>
  );
}