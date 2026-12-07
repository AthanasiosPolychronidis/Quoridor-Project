"use client";

import { useState, type FormEvent } from "react";

type Lobby = {
  id: string;
  name: string;
  host: string;
  players: number;
  maxPlayers: number;
  status: "Open" | "In game";
  visibility: "Public" | "Private";
  code?: string;
};

const sampleLobbies: Lobby[] = [
  {
    id: "long-way-home",
    name: "The long way home",
    host: "wallflower",
    players: 1,
    maxPlayers: 2,
    status: "Open",
    visibility: "Public",
  },
  {
    id: "one-wall",
    name: "One wall at a time",
    host: "pawnstar",
    players: 3,
    maxPlayers: 4,
    status: "Open",
    visibility: "Public",
  },
  {
    id: "friendly-detour",
    name: "A friendly detour",
    host: "mintcondition",
    players: 2,
    maxPlayers: 4,
    status: "Open",
    visibility: "Public",
  },
  {
    id: "no-shortcuts",
    name: "No shortcuts",
    host: "pathfinder",
    players: 2,
    maxPlayers: 2,
    status: "In game",
    visibility: "Public",
  },
  {
    id: "one-more",
    name: "Just one more",
    host: "boardbored",
    players: 4,
    maxPlayers: 4,
    status: "In game",
    visibility: "Public",
  },
];

const controlClass =
  "rounded-lg border border-[#29323B] bg-[#0B0E13] px-3 py-3 text-sm text-[#F3F6F4] outline-none focus-visible:border-[#C1F17D] focus-visible:ring-2 focus-visible:ring-[#C1F17D]/30";

export default function LobbiesPage() {
  const [rooms, setRooms] = useState(sampleLobbies);
  const [roomName, setRoomName] = useState("");
  const [visibility, setVisibility] = useState<"Public" | "Private">("Public");
  const [maxPlayers, setMaxPlayers] = useState<2 | 4>(2);
  const [roomCode, setRoomCode] = useState("");
  const [message, setMessage] = useState("");
  const publicLobbies = rooms.filter(
    (lobby) => lobby.visibility === "Public",
  );

  function createLobby(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = Array.from({ length: 6 }, () =>
      "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".charAt(
        Math.floor(Math.random() * 32),
      ),
    ).join("");
    const newLobby: Lobby = {
      id: code,
      name: roomName.trim(),
      host: "You",
      players: 1,
      maxPlayers,
      status: "Open",
      visibility,
      code,
    };

    setRooms((currentRooms) => [newLobby, ...currentRooms]);
    setRoomCode(code);
    setMessage(
      `${visibility} lobby created for this visit. Share code ${code} to find it again.`,
    );
    setRoomName("");
  }

  function joinByCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const matchingLobby = rooms.find(
      (lobby) => lobby.code === roomCode.trim().toUpperCase(),
    );

    setMessage(
      matchingLobby
        ? `Lobby found: ${matchingLobby.name}. Live room joining is not connected yet.`
        : "No lobby with that code is available in this demo.",
    );
  }

  function joinLobby(lobby: Lobby) {
    setMessage(
      `${lobby.name} is ready to join. Live room joining is not connected yet.`,
    );
  }

  return (
    <main className="px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#A1AAB5]">
              Find a table
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#F3F6F4] sm:text-4xl">
              Play Quoridor
            </h1>
          </div>
          <span className="rounded-full bg-[#1D2920] px-3 py-1.5 text-sm font-medium text-[#C1F17D]">
            {publicLobbies.filter((lobby) => lobby.status === "Open").length} open
          </span>
        </div>

        {message && (
          <p
            className="mb-6 rounded-lg border border-[#354149] bg-[#13191F] px-4 py-3 text-sm text-[#C1F17D]"
            role="status"
          >
            {message}
          </p>
        )}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
          <section className="rounded-2xl border border-[#29323B] bg-[#13191F] p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-[#F3F6F4]">
              Create a lobby
            </h2>
            <form className="mt-5 space-y-5" onSubmit={createLobby}>
              <label className="block text-sm font-medium text-[#A1AAB5]">
                Room name
                <input
                  required
                  maxLength={40}
                  value={roomName}
                  onChange={(event) => setRoomName(event.target.value)}
                  placeholder="The long way home"
                  className={`${controlClass} mt-2 block w-full`}
                />
              </label>

              <fieldset>
                <legend className="mb-2 text-sm font-medium text-[#A1AAB5]">
                  Visibility
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {(["Public", "Private"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={visibility === option}
                      onClick={() => setVisibility(option)}
                      className={`min-h-11 rounded-lg border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D] ${
                        visibility === option
                          ? "border-[#C1F17D] bg-[#C1F17D] text-[#16210E]"
                          : "border-[#29323B] bg-[#0B0E13] text-[#F3F6F4] hover:bg-[#1B242B]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-2 text-sm font-medium text-[#A1AAB5]">
                  Player slots
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {([2, 4] as const).map((count) => (
                    <button
                      key={count}
                      type="button"
                      aria-pressed={maxPlayers === count}
                      onClick={() => setMaxPlayers(count)}
                      className={`min-h-11 rounded-lg border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D] ${
                        maxPlayers === count
                          ? "border-[#C1F17D] bg-[#C1F17D] text-[#16210E]"
                          : "border-[#29323B] bg-[#0B0E13] text-[#F3F6F4] hover:bg-[#1B242B]"
                      }`}
                    >
                      {count} players
                    </button>
                  ))}
                </div>
              </fieldset>

              <button
                type="submit"
                className="min-h-12 w-full rounded-lg bg-[#C1F17D] px-4 font-semibold text-[#16210E] transition-colors hover:bg-[#d2f69f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1F17D]"
              >
                Create lobby
              </button>
            </form>

            <div className="my-6 border-t border-[#29323B]" />

            <form className="space-y-3" onSubmit={joinByCode}>
              <label
                htmlFor="room-code"
                className="block text-sm font-medium text-[#A1AAB5]"
              >
                Join with a room code
              </label>
              <div className="flex gap-2">
                <input
                  id="room-code"
                  required
                  minLength={6}
                  maxLength={6}
                  pattern="[A-Za-z0-9]{6}"
                  value={roomCode}
                  onChange={(event) => setRoomCode(event.target.value)}
                  placeholder="ABCDEF"
                  autoComplete="off"
                  className={`${controlClass} min-w-0 flex-1 uppercase tracking-[0.16em] placeholder:normal-case placeholder:tracking-normal`}
                />
                <button
                  type="submit"
                  className="min-h-12 rounded-lg border border-[#354149] px-4 text-sm font-semibold text-[#F3F6F4] transition-colors hover:bg-[#1B242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D]"
                >
                  Join
                </button>
              </div>
            </form>
            <p className="mt-5 text-xs leading-5 text-[#A1AAB5]">
              This preview keeps created lobbies in the current page only. Live
              matchmaking is not connected yet.
            </p>
          </section>

          <section aria-labelledby="public-lobbies-title">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#29323B] pb-4">
              <div>
                <h2
                  id="public-lobbies-title"
                  className="text-xl font-semibold text-[#F3F6F4] sm:text-2xl"
                >
                  Public lobbies
                </h2>
                <p className="mt-1 text-sm text-[#A1AAB5]">
                  Sample tables for preview
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMessage("The sample lobby list is up to date.")}
                className="min-h-10 rounded-lg border border-[#29323B] px-3 text-sm font-medium text-[#A1AAB5] transition-colors hover:bg-[#13191F] hover:text-[#F3F6F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D]"
              >
                Refresh
              </button>
            </div>

            <ul className="mt-4 space-y-3">
              {publicLobbies.map((lobby) => {
                const isJoinable =
                  lobby.status === "Open" && lobby.players < lobby.maxPlayers;

                return (
                  <li
                    key={lobby.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#29323B] bg-[#13191F] p-4 sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-[#F3F6F4]">
                        {lobby.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#A1AAB5]">
                        Hosted by {lobby.host}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-[#F3F6F4]">
                      {lobby.players} / {lobby.maxPlayers}
                    </p>
                    <span
                      className={`min-w-16 text-sm ${
                        isJoinable ? "text-[#C1F17D]" : "text-[#A1AAB5]"
                      }`}
                    >
                      {isJoinable ? "Open" : lobby.status === "Open" ? "Full" : lobby.status}
                    </span>
                    <button
                      type="button"
                      disabled={!isJoinable}
                      onClick={() => joinLobby(lobby)}
                      className="min-h-10 min-w-20 rounded-lg border border-[#354149] px-4 text-sm font-semibold text-[#F3F6F4] transition-colors hover:bg-[#1B242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1F17D] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Join
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
