export type PlayerColor = "violet" | "coral" | "blue" | "gold";

const colorStyles: Record<PlayerColor, { marker: string; wall: string }> = {
  violet: { marker: "bg-[#C8A2FF]", wall: "bg-[#C8A2FF]" },
  coral: { marker: "bg-[#F69482]", wall: "bg-[#F69482]" },
  blue: { marker: "bg-[#6F91FF]", wall: "bg-[#6F91FF]" },
  gold: { marker: "bg-[#F6C76C]", wall: "bg-[#F6C76C]" },
};

type PlayerCardProps = {
  name: string;
  color: PlayerColor;
  wallsRemaining: number;
  turnStatus: string;
  isCurrentPlayer?: boolean;
};

export default function PlayerCard({
  name,
  color,
  wallsRemaining,
  turnStatus,
  isCurrentPlayer = false,
}: PlayerCardProps) {
  const styles = colorStyles[color];

  return (
    <article
      className={`rounded-xl border bg-[#13191F] p-4 ${
        isCurrentPlayer ? "border-[#C8A2FF]" : "border-[#29323B]"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 rounded-full ${styles.marker}`}
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-[#F3F6F4]">{name}</h3>
          <p
            className={`mt-0.5 text-xs ${
              isCurrentPlayer ? "text-[#C1F17D]" : "text-[#A1AAB5]"
            }`}
          >
            {isCurrentPlayer ? `You · ${turnStatus}` : turnStatus}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs text-[#A1AAB5]">
          {wallsRemaining} walls left
        </span>
        <div aria-hidden="true" className="flex gap-1">
          {Array.from({ length: wallsRemaining }, (_, index) => (
            <span
              key={index}
              className={`h-4 w-1.5 rounded-sm ${styles.wall}`}
            />
          ))}
        </div>
      </div>
    </article>
  );
}