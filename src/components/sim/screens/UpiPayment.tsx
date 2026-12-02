import { useState } from "react";
import { ShieldAlert, Lock } from "lucide-react";
import type { UpiInput } from "@/lib/captured-payment";

const onlyDigits = (s: string, max: number) => s.replace(/\D/g, "").slice(0, max);
const UPI_ID_RE = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/;

export function UpiPayment({ onSubmit }: { onSubmit: (input: UpiInput) => void }) {
  const [upiId, setUpiId] = useState("");
  const [pin, setPin] = useState("");

  const ready = UPI_ID_RE.test(upiId.trim()) && pin.length >= 4;

  return (
    <div className="min-h-full bg-neutral-100">
      <div className="bg-gov-blue-dark px-4 py-3">
        <p className="flex items-center gap-2 text-[13px] font-bold tracking-wide text-white">
          <Lock className="h-4 w-4" /> SECURE UPI PAYMENT — SIMULATION
        </p>
      </div>

      <div className="flex items-start gap-2 bg-notice px-4 py-3">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-notice-bar" />
        <p className="text-[12px] leading-snug font-medium text-neutral-800">
          Training Simulation — Do not enter your real UPI ID or PIN. What you type stays in your
          browser and is shown on the simulated Cyber Cell screen at the end.
        </p>
      </div>

      <div className="px-4 py-5">
        <div className="mb-4 flex items-center justify-between rounded-lg bg-white p-4 shadow-card">
          <span className="text-[14px] text-neutral-500">Fine Amount</span>
          <span className="text-[20px] font-bold text-neutral-900">₹1,000</span>
        </div>

        <div className="rounded-lg bg-white p-4 shadow-card">
          <p className="text-center text-[14px] font-bold tracking-wide text-neutral-800">
            UPI DETAILS
          </p>
          <div className="my-3 h-px bg-neutral-200" />

          <Field label="UPI ID">
            <input
              value={upiId}
              onChange={(e) => setUpiId(e.target.value.replace(/\s/g, "").slice(0, 50))}
              placeholder="demouser@upi"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="field"
            />
          </Field>

          <Field label="UPI PIN">
            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(onlyDigits(e.target.value, 6))}
              placeholder="••••"
              autoComplete="off"
              className="field"
            />
          </Field>

          <p className="mt-2 text-[11px] text-neutral-400">
            Dummy values only, e.g. demouser@upi with PIN 1234.
          </p>
        </div>

        <button
          disabled={!ready}
          onClick={() => onSubmit({ upiId, pin })}
          className={`mt-5 w-full rounded-md py-3.5 text-[15px] font-bold tracking-wide transition ${
            ready ? "bg-gov-teal text-white active:scale-[0.99]" : "bg-neutral-300 text-white"
          }`}
        >
          PAY ₹1,000
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1.5 block text-[13px] font-semibold text-neutral-700">
        {label} <span className="text-danger">*</span>
      </span>
      {children}
    </label>
  );
}