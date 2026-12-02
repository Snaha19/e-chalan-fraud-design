import { ShieldCheck, TriangleAlert, ArrowRight } from "lucide-react";

export function Reveal({ vehicle, onNext }: { vehicle: string; onNext: () => void }) {
  return (
    <div className="min-h-full bg-gradient-to-b from-amber-50 to-white px-5 py-8">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-notice">
          <TriangleAlert className="h-8 w-8 text-notice-bar" />
        </div>
        <h1 className="mt-4 text-[24px] leading-tight font-extrabold text-neutral-900">
          SIMULATION COMPLETE
        </h1>
        <p className="mt-2 text-[15px] text-neutral-600">
          You just experienced a simulated e-challan phishing attack.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {[
          `The vehicle number "${vehicle}" was never actually verified.`,
          "The ₹1,000 fine was predetermined — every visitor sees the same one.",
          "The payment page was entirely simulated.",
          "This is how phishing scams create urgency and pressure victims into handing over sensitive information.",
        ].map((t) => (
          <div
            key={t}
            className="rounded-xl border border-amber-200 bg-white p-4 text-[14px] leading-relaxed text-neutral-700 shadow-card"
          >
            {t}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-xl bg-safe/12 p-4">
        <ShieldCheck className="h-7 w-7 shrink-0 text-safe" />
        <p className="text-[15px] font-bold text-neutral-900">NO REAL PAYMENT WAS MADE</p>
      </div>

      <button
        onClick={onNext}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-4 text-[15px] font-bold text-white active:scale-[0.99]"
      >
        See what the scammer received <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}