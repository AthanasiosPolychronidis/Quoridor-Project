"use client";

import { useState, type FormEvent } from "react";
import Message, { type ChatMessage } from "@/components/Game/Message";

const initialMessages: ChatMessage[] = [
  {
    id: "message-1",
    name: "wallflower",
    text: "Hey! Ready for a rematch?",
    time: "12:40",
    color: "coral",
  },
  {
    id: "message-2",
    name: "alexchen",
    text: "Absolutely. Let’s do this.",
    time: "12:41",
    color: "violet",
    isOwn: true,
  },
  {
    id: "message-3",
    name: "pawnstar",
    text: "Four players. Twice the trouble.",
    time: "12:42",
    color: "blue",
  },
];

export default function MessageBoard() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();

    if (!text) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `message-${Date.now()}`,
        name: "alexchen",
        text,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        color: "violet",
        isOwn: true,
      },
    ]);
    setDraft("");
  }

  return (
    <section
      aria-labelledby="room-chat-title"
      className="flex min-h-[26rem] flex-col rounded-2xl border border-[#29323B] bg-[#13191F] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#29323B] pb-4">
        <div>
          <h2
            id="room-chat-title"
            className="text-lg font-semibold text-[#F3F6F4]"
          >
            Room chat
          </h2>
          <p className="mt-0.5 text-xs text-[#A1AAB5]">
            Messages stay in this preview
          </p>
        </div>
        <span className="rounded-full bg-[#1D2920] px-2.5 py-1 text-xs font-medium text-[#C1F17D]">
          Preview
        </span>
      </div>

      <ul
        aria-live="polite"
        className="my-4 flex max-h-[26rem] flex-1 flex-col gap-4 overflow-y-auto pr-1"
      >
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
      </ul>

      <form
        className="mt-auto flex gap-2 border-t border-[#29323B] pt-4"
        onSubmit={sendMessage}
      >
        <label className="sr-only" htmlFor="room-message">
          Message the room
        </label>
        <input
          id="room-message"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={300}
          placeholder="Message the room…"
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-[#29323B] bg-[#0B0E13] px-3 text-sm text-[#F3F6F4] outline-none placeholder:text-[#A1AAB5] focus-visible:border-[#C1F17D] focus-visible:ring-2 focus-visible:ring-[#C1F17D]/30"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="min-h-11 rounded-lg bg-[#C1F17D] px-4 text-sm font-semibold text-[#16210E] transition-colors hover:bg-[#d2f69f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}