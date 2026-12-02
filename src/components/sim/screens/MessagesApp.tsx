import { ChevronLeft, Info } from "lucide-react";

export function MessagesApp({
  onOpenLink,
  onBack,
}: {
  onOpenLink: () => void;
  onBack: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col bg-phone-dark">
      <div className="flex items-center gap-1 border-b border-white/10 px-3 pb-3">
        <button onClick={onBack} aria-label="Back" className="text-gov-blue">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-[16px] font-semibold text-phone-dark-fg">
            +91 88899457573
          </p>
          <p className="text-[11px] text-white/40">Unknown sender</p>
        </div>
        <Info className="h-5 w-5 shrink-0 text-gov-blue" />
      </div>

      <div className="flex-1 px-4 py-5">
        <p className="mb-3 text-center text-[11px] font-medium text-white/40">
          Text Message · SMS
          <br />
          Yesterday, 1:29 PM
        </p>

        <div className="max-w-[85%] rounded-3xl rounded-bl-lg bg-white/12 px-4 py-3">
          <p className="text-[15px] leading-relaxed whitespace-pre-line text-phone-dark-fg">
            {`IMPORTANT

Your December traffic fine is still unpaid.

Resolve it immediately to avoid extra legal issues.

Check your challan details:
`}
            <button
              onClick={onOpenLink}
              className="font-medium text-sky-400 underline underline-offset-2 active:opacity-60"
            >
              https://ink.ink/vx9xw
            </button>
          </p>
        </div>

        <p className="mt-6 text-center text-[11px] text-white/30">
          Simulation: tap the link to see what happens next.
        </p>
      </div>

      <div className="border-t border-white/10 px-4 py-3">
        <div className="rounded-full border border-white/15 px-4 py-2 text-[14px] text-white/30">
          Text Message · SMS
        </div>
      </div>
    </div>
  );
}
