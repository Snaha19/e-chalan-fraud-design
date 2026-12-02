/**
 * Client-side "captured data" for the Cyber Cell demo view.
 *
 * Nothing here touches the network. A record is built when the trainee submits the
 * fake payment form, logged to the browser console, and kept in React state so the
 * Cyber Cell screen can display it. It is discarded when the simulation restarts.
 */

export type PaymentMethodId = "card" | "upi";

/**
 * Demo switch. When `true` (current), the card number and CVV are shown exactly as typed
 * (use dummy values only!). When `false`, the card number is shown as first4 + last4 and
 * the CVV is fully masked, so a real card typed by mistake is not echoed to the console
 * or screen.
 *
 * The UPI PIN is ALWAYS masked regardless of this flag - it is never stored.
 */
export const SHOW_FULL_VALUES = true;

export interface CapturedField {
  label: string;
  value: string;
  /** True when the value was masked before being stored/displayed. */
  masked?: boolean;
}

export interface CapturedPayment {
  incidentId: string;
  capturedAt: string; // ISO timestamp
  method: PaymentMethodId;
  amount: string;
  vehicle: string;
  sourceDomain: string;
  fields: CapturedField[];
}

export interface CardInput {
  name: string;
  number: string; // digits only
  expiry: string; // MMYY digits only
  cvv: string;
}

export interface UpiInput {
  upiId: string;
  pin: string; // digits only
}

const SOURCE_DOMAIN = "echallanin-in.com";
const AMOUNT = "₹1,000";

const maskCardNumber = (digits: string) => {
  const groups = digits.replace(/(.{4})/g, "$1 ").trim();
  if (SHOW_FULL_VALUES || digits.length < 8) return groups;
  const first = digits.slice(0, 4);
  const last = digits.slice(-4);
  const middle = "*".repeat(digits.length - 8);
  return `${first}${middle}${last}`.replace(/(.{4})/g, "$1 ").trim();
};

const formatExpiry = (e: string) => (e.length > 2 ? `${e.slice(0, 2)}/${e.slice(2)}` : e);

const makeIncidentId = () => `INC-${Date.now().toString(36).toUpperCase()}`;

function base(method: PaymentMethodId, vehicle: string) {
  return {
    incidentId: makeIncidentId(),
    capturedAt: new Date().toISOString(),
    method,
    amount: AMOUNT,
    vehicle,
    sourceDomain: SOURCE_DOMAIN,
  };
}

export function captureCard(input: CardInput, vehicle: string): CapturedPayment {
  return {
    ...base("card", vehicle),
    fields: [
      { label: "Cardholder Name", value: input.name.trim() },
      {
        label: "Card Number",
        value: maskCardNumber(input.number),
        masked: !SHOW_FULL_VALUES,
      },
      { label: "Expiry (MM/YY)", value: formatExpiry(input.expiry) },
      {
        label: "CVV",
        value: SHOW_FULL_VALUES ? input.cvv : "*".repeat(input.cvv.length),
        masked: !SHOW_FULL_VALUES,
      },
    ],
  };
}

export function captureUpi(input: UpiInput, vehicle: string): CapturedPayment {
  return {
    ...base("upi", vehicle),
    fields: [
      { label: "UPI ID", value: input.upiId.trim() },
      // The PIN itself is never stored - only its length, shown as bullets.
      { label: "UPI PIN", value: "•".repeat(input.pin.length), masked: true },
    ],
  };
}

/** Demo logging: prints what the "attacker" would have received. */
export function logCapturedPayment(p: CapturedPayment) {
  console.group(`%c[CYBER CELL SIMULATION] ${p.incidentId}`, "color:#d97706;font-weight:bold");
  console.info("Captured at :", p.capturedAt);
  console.info("Source site :", p.sourceDomain);
  console.info("Vehicle no. :", p.vehicle);
  console.info("Amount      :", p.amount);
  console.info("Method      :", p.method === "card" ? "Credit/Debit Card" : "UPI");
  console.table(Object.fromEntries(p.fields.map((f) => [f.label, f.value])));
  console.info("Held in browser memory only. Nothing was transmitted.");
  console.groupEnd();
}