import { Suspense } from "react";
import Link from "next/link";
import GameBoard, { type BoardPlayer } from "@/components/Game/GameBoard";
import MessageBoard from "@/components/Game/MessageBoard";
import PlayerCard from "@/components/Game/PlayerCard";

type LobbyRoomPageProps = {
  params: Promise<{ lobbyCode: string }>;
};

type RoomPlayer = BoardPlayer & {
  wallsRemaining: number;
  turnStatus: string;
};

const players: RoomPlayer[] = [
  {
    name: "alexchen",
    color: "violet",
    row: 7,
    column: 4,
    wallsRemaining: 4,
    turnStatus: "Your turn",
  },
  {
    name: "wallflower",
    color: "coral",
    row: 1,
    column: 4,
    wallsRemaining: 4,
    turnStatus: "Waiting for turn",
  },
  {
    name: "pawnstar",
    color: "blue",
    row: 4,
    column: 1,
    wallsRemaining: 4,
    turnStatus: "Waiting for turn",
  },
  {
    name: "mintcondition",
    color: "gold",
    row: 4,
    column: 7,
    wallsRemaining: 4,
    turnStatus: "Waiting for turn",
  },
];

export default function LobbyRoomPage({ params }: LobbyRoomPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-[calc(100svh-5rem)] items-center justify-center px-4 py-8">
          <p role="status" className="text-sm text-[#A1AAB5]">
            Loading room…
          </p>
        </main>
      }
    >
      <LobbyRoom params={params} />
    </Suspense>
  );
}

async function LobbyRoom({ params }: LobbyRoomPageProps) {
  const { lobbyCode } = await params;

  return (
    <main className="min-h-[calc(100svh-5rem)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="mb-7 flex flex-col gap-4 border-b border-[#29323B] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#C1F17D]">
              Room {lobbyCode.toUpperCase()}
            </p>
            <h1 className="mt-1 truncate text-3xl font-bold tracking-tight text-[#F3F6F4] sm:text-4xl">
              The long way home
            </h1>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <p className="text-sm text-[#A1AAB5]">Round 1 · Casual</p>
            <Link
              href="/lobbies"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#354149] px-4 text-sm font-semibold text-[#F3F6F4] transition-colors hover:bg-[#13191F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D]"
            >
              Back to lobbies
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(14rem,16rem)_minmax(0,1fr)_minmax(17rem,21rem)] xl:gap-6">
          <section
            aria-labelledby="players-title"
            className="order-2 min-w-0 xl:order-1"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2
                id="players-title"
                className="text-lg font-semibold text-[#F3F6F4]"
              >
                Players
              </h2>
              <span className="text-sm text-[#A1AAB5]">
                {players.length} at the table
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
              {players.map((player) => (
                <li key={player.name}>
                  <PlayerCard
                    name={player.name}
                    color={player.color}
                    wallsRemaining={player.wallsRemaining}
                    turnStatus={player.turnStatus}
                    isCurrentPlayer={player.color === "violet"}
                  />
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-label="Game board"
            className="order-1 min-w-0 xl:order-2"
          >
            <GameBoard players={players} />
            <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-6 text-[#A1AAB5]">
              This is a board preview. Game moves are not connected yet.
            </p>
          </section>

          <div className="order-3 min-w-0">
            <MessageBoard />
          </div>
        </div>
      </div>
    </main>
  );
}
