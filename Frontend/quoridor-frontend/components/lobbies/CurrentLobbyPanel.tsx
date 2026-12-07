export default function CurrentLobbyPanel() {
  return (
    <aside className="h-fit border border-[#d6d3c7] bg-white p-6 sm:p-7">
      <div className="border-b border-[#e7e4da] pb-5">
        <p className="text-sm font-medium text-[#8a6840]">Your table</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#183529]">
          Your lobby
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#68736a]">
          You haven’t joined a lobby yet. Create a table or join friends with a
          room code.
        </p>
      </div>

      <form className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="create-max-players"
            className="mb-2 block text-sm font-medium text-[#293b30]"
          >
            Player slots
          </label>
          <select
            id="create-max-players"
            name="max_players"
            defaultValue="2"
            disabled
            className="w-full border border-[#d6d3c7] bg-[#faf9f5] px-3 py-2.5 text-sm text-[#68736a] disabled:cursor-not-allowed"
          >
            <option value="2">2 players</option>
            <option value="4">4 players</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-[#293b30]">
          <input
            type="checkbox"
            name="is_public"
            defaultChecked
            disabled
            className="h-4 w-4 accent-[#254b3b]"
          />
          Public lobby
        </label>

        <button
          type="button"
          disabled
          className="w-full bg-[#254b3b] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Create lobby
        </button>
      </form>

      <div className="my-6 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-[#e7e4da]" />
        <span className="text-xs text-[#8a9189]">or</span>
        <span className="h-px flex-1 bg-[#e7e4da]" />
      </div>

      <form className="space-y-3">
        <label
          htmlFor="join-room-code"
          className="block text-sm font-medium text-[#293b30]"
        >
          Join with a room code
        </label>
        <input
          id="join-room-code"
          name="room_code"
          type="text"
          minLength={6}
          maxLength={6}
          pattern="[A-Za-z]{6}"
          autoComplete="off"
          placeholder="e.g. ABCDEF"
          disabled
          className="w-full border border-[#d6d3c7] bg-[#faf9f5] px-3 py-2.5 text-sm uppercase tracking-[0.18em] text-[#293b30] placeholder:normal-case placeholder:tracking-normal disabled:cursor-not-allowed"
        />
        <button
          type="button"
          disabled
          className="w-full border border-[#254b3b] px-4 py-3 text-sm font-semibold text-[#254b3b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Join lobby
        </button>
      </form>

      <p className="mt-5 text-xs leading-5 text-[#777f76]">
        Lobby actions will be available when the game service is connected.
      </p>
    </aside>
  );
}
