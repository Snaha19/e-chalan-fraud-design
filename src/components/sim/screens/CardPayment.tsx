import { useState } from "react";
import { ShieldAlert, Lock } from "lucide-react";
import type { CardInput } from "@/lib/captured-payment";

const onlyDigits = (s: string, max: number) => s.replace(/\D/g, "").slice(0, max);

export function CardPayment({ onSubmit }: { onSubmit: (input: CardInput) => void }) {
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const ready =
    name.trim().length > 1 && card.length >= 12 && expiry.length >= 4 && cvv.length >= 3;

  return (
    <div className="min-h-full bg-neutral-100">
      <div className="bg-gov-blue-dark px-4 py-3">
        <p className="flex items-center gap-2 text-[13px] font-bold tracking-wide text-white">
          <Lock className="h-4 w-4" /> SECURE PAYMENT — SIMULATION
        </p>
      </div>

      <div className="flex items-start gap-2 bg-notice px-4 py-3">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-notice-bar" />
        <p className="text-[12px] leading-snug font-medium text-neutral-800">
          Training Simulation — Do not enter real card information. What you type stays in your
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
            PAYMENT DETAILS
          </p>
          <div className="my-3 h-px bg-neutral-200" />

          <Field label="Cardholder Name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 40))}
              placeholder="DEMO USER"
              autoComplete="off"
              className="field"
            />
          </Field>

          <Field label="Card Number">
            <input
              inputMode="numeric"
              value={card.replace(/(.{4})/g, "$1 ").trim()}
              onChange={(e) => setCard(onlyDigits(e.target.value, 16))}
              placeholder="4111 1111 1111 1111"
              autoComplete="off"
              className="field"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Expiry (MM/YY)">
              <input
                inputMode="numeric"
                value={expiry.length > 2 ? `${expiry.slice(0, 2)}/${expiry.slice(2)}` : expiry}
                onChange={(e) => setExpiry(onlyDigits(e.target.value, 4))}
                placeholder="12/29"
                autoComplete="off"
                className="field"
              />
            </Field>
            <Field label="CVV">
              <input
                inputMode="numeric"
                value={cvv}
                onChange={(e) => setCvv(onlyDigits(e.target.value, 3))}
                placeholder="123"
                autoComplete="off"
                className="field"
              />
            </Field>
          </div>

          <p className="mt-2 text-[11px] text-neutral-400">
            Dummy values only, e.g. 4111 1111 1111 1111.
          </p>
        </div>

        <button
          disabled={!ready}
          onClick={() => onSubmit({ name, number: card, expiry, cvv })}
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