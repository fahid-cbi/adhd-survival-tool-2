import { CreditCard, Lock } from "lucide-react";

export type PaymentMethod =
  | "card" | "bank" | "klarna" | "amazon_pay" | "cashapp";

interface PaymentMethodSectionProps {
  paymentMethod: PaymentMethod;
  setPaymentMethod: (m: PaymentMethod) => void;
  cardNumber: string;
  setCardNumber: (num: string) => void;
  cardExpiry: string;
  setCardExpiry: (exp: string) => void;
  cardCvc: string;
  setCardCvc: (cvc: string) => void;
}

export function PaymentMethodSection({
  paymentMethod,
  setPaymentMethod,
  cardNumber,
  setCardNumber,
  cardExpiry,
  setCardExpiry,
  cardCvc,
  setCardCvc,
}: PaymentMethodSectionProps) {
  return (
    <div className="border border-neutral-200 rounded-lg p-3 sm:p-4 bg-neutral-50/50 space-y-3">
      {/* Payment Method Selector Tabs */}
      <div className="flex flex-wrap gap-1.5 pb-2 border-b border-neutral-200">
        <button
          type="button"
          onClick={() => setPaymentMethod("card")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
            paymentMethod === "card"
              ? "bg-white border-[#188bf6] text-[#188bf6] shadow-2xs"
              : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Card</span>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod("bank")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
            paymentMethod === "bank"
              ? "bg-white border-[#188bf6] text-[#188bf6] shadow-2xs"
              : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100"
          }`}
        >
          <span>Bank</span>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded">
            $5 back
          </span>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod("klarna")}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
            paymentMethod === "klarna"
              ? "bg-white border-[#188bf6] text-[#188bf6] shadow-2xs"
              : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100"
          }`}
        >
          Klarna
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod("amazon_pay")}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
            paymentMethod === "amazon_pay"
              ? "bg-white border-[#188bf6] text-[#188bf6] shadow-2xs"
              : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100"
          }`}
        >
          Amazon Pay
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod("cashapp")}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
            paymentMethod === "cashapp"
              ? "bg-white border-[#188bf6] text-[#188bf6] shadow-2xs"
              : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100"
          }`}
        >
          Cash App Pay
        </button>
      </div>

      {paymentMethod === "card" ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-neutral-500">
            <span className="flex items-center gap-1 font-medium">
              <Lock className="w-3 h-3 text-neutral-600" />
              Secure, fast checkout with Link
            </span>
            <div className="flex items-center gap-1 font-mono text-[10px] font-semibold text-neutral-600">
              <span className="px-1 py-0.5 bg-neutral-200/80 rounded">
                VISA
              </span>
              <span className="px-1 py-0.5 bg-neutral-200/80 rounded">MC</span>
              <span className="px-1 py-0.5 bg-neutral-200/80 rounded">
                AMEX
              </span>
              <span className="px-1 py-0.5 bg-neutral-200/80 rounded">
                DISC
              </span>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
              Card number
            </label>
            <input
              type="text"
              required
              maxLength={19}
              value={cardNumber}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                const formatted = v.replace(/(\d{4})/g, "$1 ").trim();
                setCardNumber(formatted);
              }}
              placeholder="1234 1234 1234 1234"
              className="w-full h-10 px-3 text-xs bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#188bf6] font-mono tracking-wider"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                Expiration date
              </label>
              <input
                type="text"
                required
                maxLength={7}
                value={cardExpiry}
                onChange={(e) => {
                  let v = e.target.value.replace(/\D/g, "");
                  if (v.length > 4) v = v.slice(0, 4);
                  if (v.length > 2) {
                    v = v.slice(0, 2) + " / " + v.slice(2);
                  }
                  setCardExpiry(v);
                }}
                placeholder="MM / YY"
                className="w-full h-10 px-3 text-xs bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#188bf6] font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                Security code (CVC)
              </label>
              <input
                type="text"
                required
                maxLength={4}
                value={cardCvc}
                onChange={(e) =>
                  setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                placeholder="CVC"
                className="w-full h-10 px-3 text-xs bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#188bf6] font-mono"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="py-4 text-center text-xs text-neutral-600 bg-white rounded border border-neutral-200">
          You will be redirected securely to complete payment via{" "}
          <strong className="capitalize font-semibold text-neutral-900">
            {paymentMethod.replace("_", " ")}
          </strong>
          .
        </div>
      )}
    </div>
  );
}
