export type BoardPlayer = {
  name: string;
  color: "violet" | "coral" | "blue" | "gold";
  row: number;
  column: number;
};

const pawnColors: Record<BoardPlayer["color"], string> = {
  violet: "bg-[#C8A2FF] ring-[#C8A2FF]/30",
  coral: "bg-[#F69482] ring-[#F69482]/30",
  blue: "bg-[#6F91FF] ring-[#6F91FF]/30",
  gold: "bg-[#F6C76C] ring-[#F6C76C]/30",
};

const walls = [
  {
    direction: "horizontal",
    left: "28%",
    top: "64%",
    color: "bg-[#6F91FF]",
  },
  {
    direction: "vertical",
    left: "64%",
    top: "36%",
    color: "bg-[#F69482]",
  },
  {
    direction: "horizontal",
    left: "18%",
    top: "28%",
    color: "bg-[#C1F17D]",
  },
  {
    direction: "vertical",
    left: "38%",
    top: "48%",
    color: "bg-[#6F91FF]",
  },
] as const;

export default function GameBoard({ players }: { players: BoardPlayer[] }) {
  return (
    <div
      role="img"
      aria-label="Quoridor board preview with four players and walls"
      className="relative mx-auto aspect-square w-full max-w-[700px] overflow-hidden rounded-[26px] border border-[#354149] bg-[#1B242B] p-[6.5%] shadow-[0_24px_80px_rgba(0,0,0,0.2)]"
    >
      <div className="grid h-full grid-cols-9 grid-rows-9 gap-[1.1%]">
        {Array.from({ length: 81 }, (_, index) => (
          <span key={index} className="rounded-[3px] bg-[#303C44]" />
        ))}
      </div>

      {walls.map((wall) => (
        <span
          key={`${wall.direction}-${wall.left}-${wall.top}`}
          className={`absolute rounded-sm ${
            wall.direction === "horizontal"
              ? "h-[1.5%] w-[25%]"
              : "h-[25%] w-[1.5%]"
          } ${wall.color}`}
          style={{ left: wall.left, top: wall.top }}
        />
      ))}

      {players.map((player) => (
        <span
          key={player.name}
          aria-hidden="true"
          className={`absolute h-[6%] w-[6%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ${pawnColors[player.color]}`}
          style={{
            left: `${7 + ((player.column + 0.5) * 86) / 9}%`,
            top: `${7 + ((player.row + 0.5) * 86) / 9}%`,
          }}
        />
      ))}
    </div>
  );
}