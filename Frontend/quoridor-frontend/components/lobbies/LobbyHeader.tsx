import Link from "next/link";

export default function LobbyHeader() {
  return (
    <header className="border-b border-[#d6d3c7] bg-[#f7f6f0]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254b3b]"
          aria-label="Quoridor home"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 grid-cols-3 gap-1 border border-[#254b3b] p-1"
          >
            <span className="bg-[#254b3b]" />
            <span className="bg-[#d49a4a]" />
            <span className="bg-[#254b3b]" />
            <span className="bg-[#d49a4a]" />
            <span className="bg-[#254b3b]" />
            <span className="bg-[#d49a4a]" />
            <span className="bg-[#254b3b]" />
            <span className="bg-[#d49a4a]" />
            <span className="bg-[#254b3b]" />
          </span>
          <span className="text-xl font-semibold tracking-tight text-[#183529]">
            Quoridor
          </span>
        </Link>

        <Link
          href="/"
          className="text-sm font-medium text-[#526458] underline-offset-4 hover:text-[#183529] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254b3b]"
        >
          Back to home
        </Link>
      </div>
    </header>
  );
}
