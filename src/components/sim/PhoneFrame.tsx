import { useEffect, useState, type ReactNode } from "react";
import { Signal, Wifi, BatteryFull } from "lucide-react";

function useClock() {
  const [time, setTime] = useState("9:41");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function StatusBar({ dark = false }: { dark?: boolean }) {
  const time = useClock();
  return (
    <div
      className={`relative z-20 flex h-11 shrink-0 items-center justify-between px-6 text-[13px] font-semibold ${
        dark ? "text-phone-dark-fg" : "text-phone-fg"
      }`}
    >
      <span className="tabular-nums">{time}</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-3.5 w-3.5" strokeWidth={2.5} />
        <Wifi className="h-3.5 w-3.5" strokeWidth={2.5} />
        <BatteryFull className="h-4 w-4" strokeWidth={2} />
      </div>
    </div>
  );
}

export function PhoneFrame({
  children,
  dark = false,
  statusBar = true,
}: {
  children: ReactNode;
  dark?: boolean;
  statusBar?: boolean;
}) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-stage p-0 sm:p-6">
      <div className="w-full max-w-[400px] sm:rounded-[2.75rem] sm:border-[10px] sm:border-phone-bezel sm:shadow-phone">
        <div
          className={`relative flex h-[100svh] w-full flex-col overflow-hidden sm:h-[820px] sm:rounded-[2.1rem] ${
            dark ? "bg-phone-dark" : "bg-phone"
          }`}
        >
          {statusBar && <StatusBar dark={dark} />}
          <div className="relative min-h-0 flex-1 overflow-y-auto">{children}</div>
          <div className="flex h-6 shrink-0 items-center justify-center">
            <div
              className={`h-1 w-32 rounded-full ${dark ? "bg-phone-dark-fg/60" : "bg-phone-fg/30"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
