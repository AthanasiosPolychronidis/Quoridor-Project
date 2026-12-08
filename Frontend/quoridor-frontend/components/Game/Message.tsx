export type ChatMessage = {
  id: string;
  name: string;
  text: string;
  time: string;
  color: "violet" | "coral" | "blue";
  isOwn?: boolean;
};

const nameColors: Record<ChatMessage["color"], string> = {
  violet: "text-[#C8A2FF]",
  coral: "text-[#F69482]",
  blue: "text-[#6F91FF]",
};

export default function Message({ message }: { message: ChatMessage }) {
  return (
    <li
      className={`flex flex-col ${
        message.isOwn ? "items-end" : "items-start"
      }`}
    >
      <div className="mb-1 flex max-w-full items-baseline gap-2">
        <span
          className={`truncate text-xs font-semibold ${nameColors[message.color]}`}
        >
          {message.isOwn ? `${message.name} · You` : message.name}
        </span>
        <time className="shrink-0 text-[11px] text-[#A1AAB5]">
          {message.time}
        </time>
      </div>
      <p
        className={`max-w-[90%] break-words rounded-xl px-3 py-2.5 text-sm leading-5 text-[#F3F6F4] ${
          message.isOwn ? "bg-[#292235]" : "bg-[#1D262E]"
        }`}
      >
        {message.text}
      </p>
    </li>
  );
}