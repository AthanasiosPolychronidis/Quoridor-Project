export default function PublicLobbies() {
  return (
    <section aria-labelledby="public-lobbies-title">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d6d3c7] pb-4">
        <div>
          <p className="text-sm font-medium text-[#8a6840]">Find a match</p>
          <h2
            id="public-lobbies-title"
            className="mt-1 text-3xl font-semibold tracking-tight text-[#183529]"
          >
            Public lobbies
          </h2>
        </div>
        <button
          type="button"
          disabled
          className="border border-[#c8c8bc] px-4 py-2 text-sm font-medium text-[#68736a] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Refresh
        </button>
      </div>

      <div className="mt-6 flex min-h-64 flex-col items-center justify-center border border-dashed border-[#c8c8bc] bg-[#f7f6f0] px-6 py-12 text-center">
        <div
          aria-hidden="true"
          className="mb-5 grid h-16 w-16 grid-cols-3 gap-1 border border-[#d6d3c7] bg-white p-2"
        >
          {Array.from({ length: 9 }, (_, index) => (
            <span
              key={index}
              className={index === 4 ? "bg-[#d49a4a]" : "bg-[#e6e5dc]"}
            />
          ))}
        </div>
        <h3 className="text-lg font-semibold text-[#293b30]">
          No public tables to show
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[#68736a]">
          Public lobby discovery isn’t connected yet. Once it is, open games
          will appear here.
        </p>
      </div>
    </section>
  );
}
