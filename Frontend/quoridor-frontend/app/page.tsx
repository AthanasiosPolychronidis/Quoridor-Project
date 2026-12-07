import Link from "next/link";

const boardWalls = [
  "absolute left-[28%] top-[64%] h-[1.7%] w-[25%] rounded-sm bg-[#6F91FF]",
  "absolute left-[64%] top-[36%] h-[25%] w-[1.7%] rounded-sm bg-[#F69482]",
  "absolute left-[18%] top-[28%] h-[1.7%] w-[25%] rounded-sm bg-[#C1F17D]",
  "absolute left-[36%] top-[46%] h-[25%] w-[1.7%] rounded-sm bg-[#6F91FF]",
];

export default function Home() {
  return (
    <main className="flex min-h-[calc(100svh-5rem)] items-center px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <section className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
          <p className="mb-4 text-sm font-medium text-[#A1AAB5]">
            A strategy game for two or four players
          </p>
          <h1 className="text-6xl font-bold leading-[1.05] tracking-tight text-[#F3F6F4] sm:text-7xl md:text-8xl">
            Quoridor
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#A1AAB5] lg:mx-0">
            Race to the other side. Place walls to slow your rivals, but always
            leave them a way through.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              href="/lobbies"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C1F17D] px-8 font-semibold text-[#16210E] transition-colors hover:bg-[#d2f69f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D]"
            >
              Play
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#29323B] bg-[#13191F] px-8 font-semibold text-[#F3F6F4] transition-colors hover:bg-[#1B242B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D]"
            >
              About the game
            </Link>
          </div>
          <p className="mt-5 text-sm text-[#A1AAB5]">
            Games usually take 10–20 minutes.
          </p>
        </section>

        <div
          aria-hidden="true"
          className="relative mx-auto aspect-square w-full max-w-[560px] rounded-[26px] border border-[#354149] bg-[#1B242B] p-[6.5%] shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
        >
          <div className="grid h-full grid-cols-9 grid-rows-9 gap-[1.1%]">
            {Array.from({ length: 81 }, (_, index) => (
              <span
                key={index}
                className="rounded-[3px] bg-[#303C44]"
              />
            ))}
          </div>
          {boardWalls.map((className) => (
            <span key={className} className={className} />
          ))}
        </div>
      </div>
    </main>
  );
}
