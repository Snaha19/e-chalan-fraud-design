
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, RotateCw, Lock, Mic } from "lucide-react";

export function BrowserChrome({
  url,
  children,
  onBack,
}: {
  url: string;
  children: ReactNode;
  onBack?: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col bg-white">
      <div className="sticky top-0 z-10 bg-chrome px-3 py-2">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            aria-label="Back"
            className="p-1 text-white/80 disabled:opacity-30"
            disabled={!onBack}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <ArrowRight className="h-5 w-5 shrink-0 text-white/30" />

          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/15 px-3 py-1.5">
            <Lock className="h-3.5 w-3.5 shrink-0 text-white/60" />

            <span className="truncate text-[13px] text-white/90">
              {url}
            </span>

            <Mic className="ml-auto h-3.5 w-3.5 shrink-0 text-white/60" />
          </div>

          <RotateCw className="h-4 w-4 shrink-0 text-white/70" />
        </div>
      </div>

      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

export function GovHeader() {
  return (
    <div className="flex flex-col items-center justify-center bg-gov-white py-3 text-center text-black">
      
      {/* Small Ashoka Stambha */}
      <div className="mx-auto mb-1 flex h-16 w-16 items-center justify-center">
        <img
          src="/ashoka-emblem.png"
          alt="Ashoka Stambha"
          className="h-16 w-16 object-contain"
        />
      </div>

      {/* Government Portal Title */}
      <h1 className="text-[16px] leading-tight font-bold py-4" >
        e-Challan <br></br> Digital Traffic/Transport Enforcement Solution
      </h1>

      {/* Ministry Text */}
      <p className="mt-1 text-[11px] text-blue-600">
        An initiative of MoRTH, Government of India
      </p>
    </div>
  );
}

