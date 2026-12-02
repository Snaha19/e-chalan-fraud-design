import { RotateCcw } from "lucide-react";

const redFlags = [
  "Unexpected traffic-fine message",
  "Urgent / threatening language",
  "Suspicious shortened URL",
  "Pressure to pay immediately",
  "Fake verification process",
  "Same fine appearing for different vehicle numbers",
  "Request for financial information",
  "Fake payment interface",
];

const actions = [
  "Do not click unexpected links.",
  "Verify the challan through the official government channel.",
  "Never share OTPs, CVVs, PINs, or passwords.",
  "Do not enter card information into suspicious links.",
  "Close the page and report the suspicious message.",
];

export function Analysis({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="min-h-full bg-neutral-950 px-5 py-8">
      <h1 className="text-[24px] font-extrabold text-white">How Did You Get Tricked?</h1>
      <p className="mt-1.5 text-[14px] text-white/50">
        Eight warning signs were hidden in that flow.
      </p>

      <p className="mt-6 text-[12px] font-bold tracking-widest text-danger uppercase">Red flags</p>
      <ul className="mt-3 space-y-2">
        {redFlags.map((f) => (
          <li
            key={f}
            className="flex gap-3 rounded-lg border border-danger/30 bg-danger/10 px-3.5 py-3 text-[14px] text-white/90"
          >
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-danger" />
            {f}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[12px] font-bold tracking-widest text-safe uppercase">
        What should you have done?
      </p>
      <ul className="mt-3 space-y-2">
        {actions.map((a) => (
          <li
            key={a}
            className="flex gap-3 rounded-lg border border-safe/30 bg-safe/10 px-3.5 py-3 text-[14px] text-white/90"
          >
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-safe" />
            {a}
          </li>
        ))}
      </ul>

      <button
        onClick={onRestart}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 py-4 text-[15px] font-bold text-white active:scale-[0.99]"
      >
        <RotateCcw className="h-4 w-4" /> Restart simulation
      </button>

      <p className="mt-6 text-center text-[11px] text-white/30">
        Cybersecurity awareness simulation · Nothing left your browser
      </p>
    </div>
  );
}