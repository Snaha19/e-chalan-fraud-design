import { useState } from "react";
import { CreditCard, CheckCircle2, Smartphone, Info } from "lucide-react";
import { BrowserChrome } from "../BrowserChrome";
import type { PaymentMethodId } from "@/lib/captured-payment";

export function PaymentMethod({
  onContinue,
  onBack,
}: {
  onContinue: (method: PaymentMethodId) => void;
  onBack: () => void;
}) {
  const [method, setMethod] = useState<PaymentMethodId>("card");

  return (
    <BrowserChrome url="echallanin-in.com/pay" onBack={onBack}>
      <div className="min-h-full bg-neutral-100 px-4 py-5">
        <h2 className="text-[19px] font-bold text-neutral-900">Pay Traffic Fine</h2>

        <div className="mt-3 flex items-center gap-2 rounded bg-teal-50 px-3 py-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-safe" />
          <p className="text-[14px] text-neutral-800">
            Fine details verified. Proceed to secure payment.
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-lg bg-white p-4 shadow-card">
          <span className="text-[14px] text-neutral-500">Amount payable</span>
          <span className="text-[22px] font-bold text-neutral-900">₹1,000</span>
        </div>

        <div className="mt-4 rounded-lg bg-white p-4 shadow-card">
          <p className="text-[16px] font-bold text-neutral-900">Payment Method</p>
          <div className="my-3 h-px bg-neutral-200" />

          {(
            [
              { id: "card", icon: CreditCard, title: "Credit/Debit Card", sub: "Visa, MasterCard" },
              { id: "upi", icon: Smartphone, title: "Simulated UPI", sub: "Demo option only" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              onClick={() => setMethod(opt.id)}
              className={`mb-3 flex w-full items-center gap-3 rounded-lg border-2 p-4 text-left transition ${
                method === opt.id ? "border-gov-blue bg-sky-50" : "border-neutral-200 bg-white"
              }`}
            >
              <opt.icon
                className={`h-6 w-6 shrink-0 ${method === opt.id ? "text-gov-blue" : "text-neutral-400"}`}
              />
              <div className="min-w-0">
                <p
                  className={`text-[15px] font-bold ${method === opt.id ? "text-gov-blue" : "text-neutral-700"}`}
                >
                  {opt.title}
                </p>
                <p className="text-[13px] text-neutral-500">{opt.sub}</p>
              </div>
            </button>
          ))}

          <div className="flex items-center gap-2 rounded bg-neutral-50 px-3 py-3">
            <Info className="h-4 w-4 shrink-0 text-gov-blue" />
            <p className="text-[13px] text-gov-blue">
              Secure payment simulation — no real bank involved
            </p>
          </div>
        </div>

        <button
          onClick={() => onContinue(method)}
          className="mt-5 w-full rounded-md bg-gov-teal py-3.5 text-[15px] font-bold tracking-wide text-white active:scale-[0.99]"
        >
          CONTINUE
        </button>
      </div>
    </BrowserChrome>
  );
}