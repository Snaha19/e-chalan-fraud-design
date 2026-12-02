import { useEffect } from "react";

export function GatewayLoading({
  title,
  subtitle,
  onDone,
  delay = 2600,
}: {
  title: string;
  subtitle: string;
  onDone: () => void;
  delay?: number;
}) {
  useEffect(() => {
    const id = setTimeout(onDone, delay);
    return () => clearTimeout(id);
  }, [onDone, delay]);

  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-white px-8 text-center">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-neutral-200 border-t-gov-blue" />
      <p className="mt-6 text-[17px] font-bold text-neutral-900">{title}</p>
      <p className="mt-1.5 text-[14px] text-neutral-500">{subtitle}</p>
      <p className="mt-8 text-[11px] tracking-wide text-neutral-400 uppercase">
        Simulation — nothing is being transmitted
      </p>
    </div>
  );
}
