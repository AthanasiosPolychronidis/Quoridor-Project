import Link from "next/link";

export default function LobbyRoomPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eeede5] px-5 py-12">
      <section className="max-w-md border border-[#d6d3c7] bg-white p-8 text-center">
        <p className="text-sm font-medium text-[#8a6840]">Quoridor</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#183529]">
          Lobby games aren’t connected yet
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#68736a]">
          You’ll be able to enter a room once lobby services are available.
        </p>
        <Link
          href="/lobbies"
          className="mt-6 inline-flex bg-[#254b3b] px-4 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254b3b]"
        >
          Back to lobbies
        </Link>
      </section>
    </main>
  );
}