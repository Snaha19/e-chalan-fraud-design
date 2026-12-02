import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";
import { PhoneFrame } from "@/components/sim/PhoneFrame";
import { LockScreen } from "@/components/sim/screens/LockScreen";
import { MessagesApp } from "@/components/sim/screens/MessagesApp";
import { ChallanLookup } from "@/components/sim/screens/ChallanLookup";
import { ChallanResult } from "@/components/sim/screens/ChallanResult";
import { GatewayLoading } from "@/components/sim/screens/GatewayLoading";
import { PaymentMethod } from "@/components/sim/screens/PaymentMethod";
import { CardPayment } from "@/components/sim/screens/CardPayment";
import { UpiPayment } from "@/components/sim/screens/UpiPayment";
import { CyberCell } from "@/components/sim/screens/CyberCell";
import { Reveal } from "@/components/sim/screens/Reveal";
import { Analysis } from "@/components/sim/screens/Analysis";
import {
  captureCard,
  captureUpi,
  logCapturedPayment,
  type CapturedPayment,
  type CardInput,
  type UpiInput,
} from "@/lib/captured-payment";

const TITLE = "Fake e-Challan Scam — Mobile Phishing Simulation";
const DESC =
  "An interactive, mobile-only cybersecurity awareness simulation showing how a fake traffic e-challan phishing scam unfolds, step by step. No real payments.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Simulation,
});

type Step =
  | "lock"
  | "sms"
  | "lookup"
  | "challan"
  | "gateway"
  | "method"
  | "card"
  | "upi"
  | "processing"
  | "reveal"
  | "cybercell"
  | "analysis";

function Simulation() {
  const [step, setStep] = useState<Step>("lock");
  const [vehicle, setVehicle] = useState("");
  // Payment details "received" by the fake site. Client-side only: React state + console.
  const [captured, setCaptured] = useState<CapturedPayment | null>(null);

  const go = useCallback((s: Step) => setStep(s), []);

  const submitPayment = useCallback(
    (record: CapturedPayment) => {
      logCapturedPayment(record);
      setCaptured(record);
      go("processing");
    },
    [go],
  );

  // Deliberately identical for every input: the "lookup" never validates anything.
  const challanNo = useMemo(() => "CHL-2026-84713", []);
  const expiry = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }, []);

  const dark = step === "lock" || step === "sms" || step === "cybercell" || step === "analysis";

  return (
    <PhoneFrame dark={dark}>
      <div key={step} className="min-h-full animate-in fade-in slide-in-from-right-4 duration-300">
        {step === "lock" && <LockScreen onOpen={() => go("sms")} />}
        {step === "sms" && (
          <MessagesApp onOpenLink={() => go("lookup")} onBack={() => go("lock")} />
        )}
        {step === "lookup" && (
          <ChallanLookup
            onBack={() => go("sms")}
            onSubmit={(v) => {
              setVehicle(v);
              go("challan");
            }}
          />
        )}
        {step === "challan" && (
          <ChallanResult
            vehicle={vehicle}
            challanNo={challanNo}
            expiry={expiry}
            onPay={() => go("gateway")}
            onBack={() => go("lookup")}
          />
        )}
        {step === "gateway" && (
          <GatewayLoading
            title="Preparing Payment Gateway"
            subtitle="Please wait while we securely connect you to the payment portal."
            onDone={() => go("method")}
          />
        )}
        {step === "method" && (
          <PaymentMethod
            onContinue={(m) => go(m === "upi" ? "upi" : "card")}
            onBack={() => go("challan")}
          />
        )}
        {step === "card" && (
          <CardPayment
            onSubmit={(input: CardInput) => submitPayment(captureCard(input, vehicle))}
          />
        )}
        {step === "upi" && (
          <UpiPayment onSubmit={(input: UpiInput) => submitPayment(captureUpi(input, vehicle))} />
        )}
        {step === "processing" && (
          <GatewayLoading
            title="Processing Payment"
            subtitle="Please do not close this window."
            delay={3000}
            onDone={() => go("reveal")}
          />
        )}
        {step === "reveal" && <Reveal vehicle={vehicle} onNext={() => go("cybercell")} />}
        {step === "cybercell" && <CyberCell data={captured} onNext={() => go("analysis")} />}
        {step === "analysis" && (
          <Analysis
            onRestart={() => {
              setVehicle("");
              setCaptured(null);
              go("lock");
            }}
          />
        )}
      </div>
    </PhoneFrame>
  );
}