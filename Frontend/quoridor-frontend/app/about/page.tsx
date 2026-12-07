export default function Main() {
  return (
    <div className="shrink-0 min-w-screen min-h-screen absolute left-0 top-[108px] overflow-hidden">
      <div className="rounded-[18px] bg-[#13191F] w-[1620px] h-[154px] absolute left-[150px] top-[500px] overflow-hidden">
        <p className="text-[#F3F6F4] font-inter text-[23px] font-semibold leading-[1.4em] w-[60px] h-[31px] absolute left-8 top-[26px]">
          Move
        </p>
        <p className="text-[#A1AAB5] font-inter text-[15px] leading-[1.4em] w-[301px] h-5 absolute left-8 top-[79px]">
          Move your pawn toward the opposite edge.
        </p>
        <p className="text-[#F3F6F4] font-inter text-[23px] font-semibold leading-[1.4em] w-32 h-[31px] absolute left-[572px] top-[26px]">
          Place a wall
        </p>
        <p className="text-[#A1AAB5] font-inter text-[15px] leading-[1.4em] w-[213px] h-5 absolute left-[572px] top-[79px]">
          Place a wall instead of moving.
        </p>
        <p className="text-[#F3F6F4] font-inter text-[23px] font-semibold leading-[1.4em] w-[190px] h-[31px] absolute left-[1112px] top-[26px]">
          Keep a path open
        </p>
        <p className="text-[#A1AAB5] font-inter text-[15px] leading-[1.4em] w-[248px] h-5 absolute left-[1112px] top-[79px]">
          Never block every route to the goal.
        </p>
      </div>
      <p className="text-[#F3F6F4] font-inter text-[38px] font-semibold leading-[1.4em] w-[357px] h-[54px] absolute left-[150px] top-[152px]">
        Development stack
      </p>
      <div className="inline-flex pt-7 pr-[214px] pb-[47px] pl-[27px] flex-col items-start gap-3.5 rounded-[13.5px] border-[1.13px] border-[#29323B] bg-[#13191F] w-[522px] h-[178px] absolute left-[150px] top-[231px] overflow-hidden">
        <p className="text-[#6F91FF] font-inter text-[11px] font-semibold leading-[1.4em] w-[62px] h-4 absolute left-[27px] top-7">
          FRONTEND
        </p>
        <p className="text-[#F3F6F4] font-inter text-[26px] font-semibold leading-[1.4em] w-[281px] h-9 absolute left-[27px] top-[59px]">
          Next.js + Tailwind CSS
        </p>
        <p className="text-[#A1AAB5] font-inter text-base leading-[1.4em] w-[280px] h-[22px] absolute left-[27px] top-[109px]">
          Web interface and responsive styling.
        </p>
      </div>
      <div className="inline-flex pt-7 pr-[251px] pb-[47px] pl-[27px] flex-col items-start gap-3.5 rounded-[13.5px] border-[1.13px] border-[#29323B] bg-[#13191F] w-[522px] h-[178px] absolute left-[699px] top-[231px] overflow-hidden">
        <p className="text-[#C1F17D] font-inter text-[11px] font-semibold leading-[1.4em] w-[55px] h-4 absolute left-[27px] top-7">
          BACKEND
        </p>
        <p className="text-[#F3F6F4] font-inter text-[27px] font-semibold leading-[1.4em] w-[94px] h-[38px] absolute left-[27px] top-[59px]">
          NestJS
        </p>
        <p className="text-[#A1AAB5] font-inter text-base leading-[1.4em] w-[244px] h-[22px] absolute left-[27px] top-[109px]">
          Game services, rooms, and chat.
        </p>
      </div>
      <div className="inline-flex pt-7 pr-[187px] pb-[47px] pl-[27px] flex-col items-start gap-3.5 rounded-[13.5px] border-[1.13px] border-[#29323B] bg-[#13191F] w-[522px] h-[178px] absolute left-[1248px] top-[231px] overflow-hidden">
        <p className="text-[#F69482] font-inter text-[11px] font-semibold leading-[1.4em] w-[59px] h-4 absolute left-[27px] top-7">
          DATABASE
        </p>
        <p className="text-[#F3F6F4] font-inter text-[27px] font-semibold leading-[1.4em] w-[277px] h-[38px] absolute left-[27px] top-[59px]">
          PostgreSQL + Prisma
        </p>
        <p className="text-[#A1AAB5] font-inter text-base leading-[1.4em] w-[308px] h-[22px] absolute left-[27px] top-[109px]">
          Player accounts, match history, and wins.
        </p>
      </div>
      <button className="cursor-pointer text-nowrap inline-flex pt-4 pr-[50px] pb-4 pl-[51px] justify-center items-center rounded-[11.3px] bg-[#C1F17D] w-[225px] h-14 absolute left-[150px] top-[701px] overflow-hidden">
        <p className="text-[#16210E] font-inter text-[17px] font-semibold leading-[1.4em] w-[124px] h-6 absolute left-[51px] top-4">
          Find a game →
        </p>
      </button>
    </div>
  );
}