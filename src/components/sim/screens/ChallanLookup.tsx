
import { useState } from "react";
import { BrowserChrome, GovHeader } from "../BrowserChrome";

export function ChallanLookup({
  onSubmit,
  onBack,
}: {
  onSubmit: (vehicle: string) => void;
  onBack: () => void;
}) {
  const [value, setValue] = useState("");
  const ready = value.trim().length > 0;

  return (
    <BrowserChrome url="echallanin-in.com" onBack={onBack}>
      <GovHeader />

      <div className="min-h-full bg-neutral-100 px-4 py-5">
        <div className="rounded-xl bg-white p-5 shadow-card">
          <h2 className="text-[18px] font-bold text-neutral-900">
            Check Challan Details
          </h2>

          <p className="mt-1 text-[13px] text-neutral-500">
            Enter your vehicle registration number to view pending challans.
          </p>

          {/* State */}
          <label className="mt-5 block text-[13px] font-semibold text-neutral-700">
            State <span className="text-red-500">*</span>
          </label>

          <select
            defaultValue=""
            className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-3 py-3 text-[15px] text-neutral-900 outline-none focus:border-gov-blue"
          >
            <option value="" disabled>
              Select State
            </option>
            <option value="WB">West Bengal</option>
            <option value="MH">Maharashtra</option>
            <option value="DL">Delhi</option>
            <option value="KA">Karnataka</option>
            <option value="UP">Uttar Pradesh</option>
            <option value="BR">Bihar</option>
            <option value="AS">Assam</option>
            <option value="TN">Tamil Nadu</option>
          </select>

          {/* Vehicle Number */}
          <label className="mt-4 block text-[13px] font-semibold text-neutral-700">
            Vehicle Number <span className="text-red-500">*</span>
          </label>

          <input
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
            maxLength={20}
            placeholder="Enter Vehicle Number"
            className="mt-2 w-full rounded-md border border-neutral-300 px-3 py-3 text-[15px] tracking-wide text-neutral-900 outline-none focus:border-gov-blue"
          />

          {/* Get Detail Button */}
          <button
            disabled={!ready}
            onClick={() => onSubmit(value.trim())}
            className={`mt-5 w-full rounded-md py-3.5 text-[15px] font-bold tracking-wide transition ${
              ready
                ? "bg-gov-blue text-white active:scale-[0.99]"
                : "cursor-not-allowed bg-neutral-300 text-white"
            }`}
          >
            GET DETAIL
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 space-y-1 text-center text-[12px] text-gov-blue">
          <p>
            Terms of Use | Privacy Policy | Copyright Policy | Contact Us
          </p>

          <p className="text-neutral-500">
            Simulated footer for training purposes only.
          </p>
        </div>
      </div>
    </BrowserChrome>
  );
}

