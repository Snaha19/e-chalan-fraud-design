import { ArrowRight, Siren, Info } from "lucide-react";
import type { CapturedPayment } from "@/lib/captured-payment";

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

export function CyberCell({ data, onNext }: { data: CapturedPayment | null; onNext: () => void }) {
  return (
    <div className="min-h-full bg-neutral-950 px-5 py-8">
      <div className="flex items-center gap-2">
        <Siren className="h-5 w-5 text-danger" />
        <p className="text-[12px] font-bold tracking-widest text-danger uppercase">
          Cyber Cell · Incident intake
        </p>
      </div>
      <h1 className="mt-2 text-[24px] leading-tight font-extrabold text-white">
        What the scammer received
      </h1>
      <p className="mt-1.5 text-[14px] text-white/50">
        This is the data a fake payment page would capture the moment you press Pay.
      </p>

      {!data ? (
        <div className="mt-6 rounded-lg border border-white/15 bg-white/5 p-4 text-[14px] text-white/70">
          No payment details were submitted in this run.
        </div>
      ) : (
        <>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/15 bg-white/5">
            {[
              { label: "Incident ID", value: data.incidentId },
              { label: "Captured at", value: fmtTime(data.capturedAt) },
              { label: "Source site", value: data.sourceDomain },
              { label: "Vehicle no.", value: data.vehicle || "—" },
              { label: "Amount demanded", value: data.amount },
              {
                label: "Method",
                value: data.method === "card" ? "Credit / Debit Card" : "UPI",
              },
            ].map((r) => (
              <Row key={r.label} label={r.label} value={r.value} />
            ))}
          </div>

          <p className="mt-6 text-[12px] font-bold tracking-widest text-danger uppercase">
            Captured payment details
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-danger/40 bg-danger/10">
            {data.fields.map((f) => (
              <Row
                key={f.label}
                label={f.label}
                value={f.value}
                mono
                danger
                masked={f.masked ?? false}
              />
            ))}
          </div>

          <div className="mt-4 flex gap-2.5 rounded-lg bg-white/5 px-3.5 py-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
            <p className="text-[12px] leading-relaxed text-white/50">
              Demo only. This record exists in your browser's memory and console, was never
              transmitted anywhere, and is erased when you restart. The UPI PIN is never stored.
            </p>
          </div>
        </>
      )}

      <button
        onClick={onNext}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-4 text-[15px] font-bold text-neutral-900 active:scale-[0.99]"
      >
        See what gave it away <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
  danger,
  masked,
}: {
  label: string;
  value: string;
  mono?: boolean;
  danger?: boolean;
  masked?: boolean;
}) {
  return (
    <div className="grid grid-cols-[8rem_minmax(0,1fr)] border-b border-white/10 last:border-b-0">
      <div className="px-3.5 py-3 text-[13px] text-white/50">{label}</div>
      <div
        className={`px-3.5 py-3 text-right text-[13px] break-all ${
          mono ? "font-mono" : ""
        } ${danger ? "font-semibold text-white" : "text-white/90"}`}
      >
        {value}
        {masked && (
          <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 align-middle text-[10px] font-sans text-white/50">
            MASKED
          </span>
        )}
      </div>
    </div>
  );
}