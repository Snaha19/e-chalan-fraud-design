import { MessageSquare, ChevronRight } from "lucide-react";

export function LockScreen({ onOpen }: { onOpen: () => void }) {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex min-h-full flex-col bg-gradient-to-b from-slate-800 via-slate-900 to-black px-5 pt-10">
      <div className="text-center text-phone-dark-fg">
        <p className="text-[15px] font-medium opacity-70">{today}</p>
        <p className="text-[66px] leading-none font-light tracking-tight">
          {new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
        </p>
      </div>

      <button
        onClick={onOpen}
        className="mt-12 w-full rounded-2xl bg-white/12 p-3.5 text-left backdrop-blur-xl transition active:scale-[0.98]"
      >
        <div className="flex items-center gap-2 text-[12px] text-white/60">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-safe">
            <MessageSquare className="h-2.5 w-2.5 text-white" />
          </span>
          <span className="font-medium tracking-wide uppercase">Messages</span>
          <span className="ml-auto">now</span>
        </div>
        <p className="mt-2 text-[15px] font-semibold text-white">+91 88899457573</p>
        <p className="mt-0.5 line-clamp-3 text-[14px] leading-snug text-white/85">
          IMPORTANT: Your December traffic fine is still unpaid. Resolve it immediately to
          avoid extra legal issues. https://ink.ink/vx9xw
        </p>
        <p className="mt-2 flex items-center gap-1 text-[12px] font-medium text-white/50">
          Tap to open <ChevronRight className="h-3 w-3" />
        </p>
      </button>

      <p className="mt-auto pb-6 text-center text-[11px] text-white/35">
        Educational simulation · No real messages or payments involved
      </p>
    </div>
  );
}
