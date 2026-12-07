import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-[#29323B]">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Quoridor home"
          className="flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D]"
        >
          <span aria-hidden="true" className="relative h-8 w-8">
            <span className="absolute left-0 top-0 h-8 w-1.5 rounded-sm bg-[#C1F17D]" />
            <span className="absolute left-3 top-0 h-1.5 w-5 rounded-sm bg-[#6F91FF]" />
            <span className="absolute left-3 top-3 h-5 w-1.5 rounded-sm bg-[#F69482]" />
            <span className="absolute left-[22px] top-3 h-1.5 w-1.5 rounded-sm bg-[#C1F17D]" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#F3F6F4] sm:text-2xl">
            quoridor
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-4 sm:gap-8"
        >
          <Link
            href="/lobbies"
            className="rounded-sm text-sm font-medium text-[#A1AAB5] transition-colors hover:text-[#F3F6F4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D]"
          >
            Play
          </Link>
          <Link
            href="/about"
            className="rounded-sm text-sm font-medium text-[#A1AAB5] transition-colors hover:text-[#F3F6F4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D]"
          >
            About
          </Link>
          <Link
            href="/lobbies"
            className="hidden min-h-10 items-center justify-center rounded-lg bg-[#C1F17D] px-4 text-sm font-semibold text-[#16210E] transition-colors hover:bg-[#d2f69f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D] sm:inline-flex sm:min-h-11 sm:px-5"
          >
            Find a game
          </Link>
        </nav>
      </div>
    </header>
  );
}