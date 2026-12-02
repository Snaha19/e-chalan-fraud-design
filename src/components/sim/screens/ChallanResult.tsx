import { AlertCircle, CircleAlert } from "lucide-react";
import { BrowserChrome, GovHeader } from "../BrowserChrome";

export function ChallanResult({
  vehicle,
  challanNo,
  expiry,
  onPay,
  onBack,
}: {
  vehicle: string;
  challanNo: string;
  expiry: string;
  onPay: () => void;
  onBack: () => void;
}) {
  return (
    <BrowserChrome url="echallanin-in.com" onBack={onBack}>
      <GovHeader />
      <div className="bg-neutral-100 px-3 py-4">
        <p className="mb-3 px-1 text-[14px] font-semibold text-gov-teal">
          Use the transaction modules to verify your transaction status.
        </p>

        <div className="mb-4 flex gap-3 rounded-sm border-l-4 border-notice-bar bg-notice p-4">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-notice-bar" />
          <div>
            <p className="text-[15px] font-bold text-neutral-900">Urgent Payment Required</p>
            <p className="mt-1 text-[13px] leading-relaxed text-neutral-700">
              Dear customer, there is an outstanding traffic fine of{" "}
              <span className="font-bold text-danger">INR 1,000</span>. Please pay it
              immediately. Failure to pay may result in additional penalties, suspension of
              driving privileges, legal action, or court proceedings.
            </p>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded bg-gov-blue px-3 py-2 text-[13px] font-bold text-white">
            Vehicle Number: {vehicle}
          </span>
          <span className="rounded bg-gov-blue px-3 py-2 text-[13px] font-bold text-white">
            Total Challan: 1
          </span>
        </div>

        <div className="overflow-hidden rounded-sm border border-neutral-300 bg-white">
          {[
            ["Challan No", challanNo],
            ["Department", "Department of Traffic"],
            ["Amount", "₹1,000"],
            ["Status", "PENDING"],
            ["Types fines", "Speeding"],
            ["Expiration Date", expiry],
          ].map(([k, v], i) => (
            <div key={k} className="grid grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="border-b border-neutral-200 bg-gov-blue px-3 py-2.5 text-[13px] font-bold text-white">
                {k}
              </div>
              <div
                className={`border-b border-neutral-200 px-3 py-2.5 text-right text-[13px] ${
                  i === 5 ? "font-bold text-danger" : "text-neutral-800"
                }`}
              >
                {v}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onPay}
          className="mx-auto mt-5 block rounded bg-gov-teal px-10 py-3.5 text-[15px] font-bold tracking-wide text-white shadow-card active:scale-[0.98]"
        >
          PAY NOW
        </button>

        <div className="mt-6 rounded bg-white p-4 shadow-card">
          <div className="flex items-center gap-2 border-b-2 border-gov-blue pb-2">
            <AlertCircle className="h-5 w-5 text-danger" />
            <p className="text-[15px] font-bold text-neutral-900">Important Notice</p>
          </div>
          <p className="mt-3 text-[13px] text-neutral-700">
            Failure to pay this fine by the expiration date may result in:
          </p>
          <ul className="mt-2 space-y-1.5 text-[13px] text-neutral-600">
            {[
              "Additional penalty charges and late fees",
              "Suspension of your driving licence",
              "Vehicle registration may be blocked",
              "Legal action and court summons",
              "Difficulty in vehicle-related transactions",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-neutral-400">•</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BrowserChrome>
  );
}
