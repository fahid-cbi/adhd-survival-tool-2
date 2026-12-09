# AI Studio — Copy-Paste Prompt (Part 1 of 2)

> Ye prompt SAME project ke liye hai. Payments already enabled hai,
> products catalog mein already add hain, locationId aur images real hain.
> Sirf ye files ko exact same code ke saath banao / overwrite karo.
> Koi `REPLACE_WITH_*` placeholder nahi — sab IDs real hain.

---

## Files banao (exact same code)

### `src/components/checkout/checkout-data.ts`

```ts
export interface OrderBump {
  id: string;
  productId: string;
  priceId: string;
  title: string;
  price: number;
  originalPrice?: number;
  headline: string;
  description: string;
  image: string;
  alt: string;
}

export const ORDER_BUMPS: OrderBump[] = [
  {
    id: "battle-pack",
    productId: "6aea28e6c8660af2460ce463",
    priceId: "6aea28e6c8660af2460ce46b",
    title: "Add The Homework & Screens Battle Pack · $9",
    price: 9,
    headline: "Are homework and screen time a daily battle?",
    description:
      'End the after-school fights. Get 6 printables: a step-by-step homework routine, a break menu and a screens-off plan with 10- and 5-minute warnings for your child, plus word-for-word scripts for you for "just one more minute!", "that\'s not fair!" and the moment homework turns into tears. Print it tonight, start tomorrow. Just $9.',
    image:
      "https://vibe.filesafe.space/1796765677444805946/attachments/6c001870-d767-49ba-b2b1-a42619681687.png",
    alt: "The Homework & Screens Battle Pack",
  },
  {
    id: "sensory-toolkit",
    productId: "6aac2dab4c5e7b0f3e5541aa",
    priceId: "6adfff342ce8699986a64806",
    title: "Add The Sensory Seeker Survival Toolkit · $17 (normally $27)",
    price: 17,
    originalPrice: 27,
    headline: "Does your child crash, climb and never stop moving?",
    description:
      "For the kid who crashes, climbs and never stops moving, and the mom who's touched out by 4 p.m. Get 9 printables, including two 18×24 posters, My Sensory Menu and My Body Feels, that your child points to instead of climbing on you, a calm-body routine for before school or the store, and a My Bedtime Routine picture chart for wound-up nights. Plus a 7-module guide for ages 4–10 from an OT and sensory-seeker mom. Normally $27, just $17 here.",
    image:
      "https://vibe.filesafe.space/1796765677444805946/attachments/eaf37123-3064-437b-9b17-23a1f81f824f.png",
    alt: "The Sensory Seeker Survival Toolkit",
  },
  {
    id: "school-pack",
    productId: "6afa2bed3c710e6aa116318b",
    priceId: "6afa2bed3c710e6aa1163198",
    title: "Add The School Pack · $9",
    price: 9,
    headline: "Added the Sensory Seeker toolkit?",
    description:
      "Take it to school. The School Pack has a teacher letter that explains what your child's body needs, a classroom movement break board they can point to, and the exact questions to ask about movement breaks and fidgets. You're on the teacher's team, and this opens the conversation the easy way. Print it tonight, send it tomorrow.",
    image:
      "https://vibe.filesafe.space/1796765677444805946/attachments/8b4497f3-7aa2-4e87-9b9f-b559be0a8b23.png",
    alt: "The Sensory Seeker School Pack",
  },
];

export const BASE_PRODUCT = {
  productId: "6acd1f2fa332b9e6cd1f9adf",
  priceId: "6acd1f2fa332b9e6cd1f9ae7",
  title: "The ADHD Survival Toolkit for Parents",
  quantity: 1,
  price: 27,
};
```

### `src/components/checkout/OrderBumpsSection.tsx`

```tsx
import { ORDER_BUMPS } from "./checkout-data";

interface OrderBumpsSectionProps {
  selectedBumps: Record<string, boolean>;
  onToggleBump: (id: string) => void;
}

export function OrderBumpsSection({
  selectedBumps,
  onToggleBump,
}: OrderBumpsSectionProps) {
  return (
    <div className="space-y-3 pt-1">
      {ORDER_BUMPS.map((bump) => {
        const isSelected = !!selectedBumps[bump.id];
        return (
          <div
            key={bump.id}
            onClick={() => onToggleBump(bump.id)}
            className={`border rounded-lg p-3 sm:p-3.5 transition-all cursor-pointer select-none ${
              isSelected
                ? "border-[#c25e24] bg-[#fffaf5] shadow-xs"
                : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50/40"
            }`}
          >
            {/* Bump Checkbox & Title bar */}
            <div className="flex items-center gap-2 pb-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#c25e24] animate-pulse shrink-0" />
              <input
                type="checkbox"
                id={`bump-${bump.id}`}
                checked={isSelected}
                onChange={() => {}}
                className="w-4 h-4 text-[#c25e24] rounded border-neutral-300 focus:ring-[#c25e24] cursor-pointer"
              />
              <label
                htmlFor={`bump-${bump.id}`}
                className="text-xs sm:text-sm font-bold text-[#b45309] cursor-pointer"
              >
                {bump.title}
              </label>
            </div>

            {/* Compact content layout: image thumbnail + description side-by-side */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 pt-1">
              {/* Compact Image Thumbnail */}
              <div className="w-28 sm:w-24 shrink-0 rounded-md overflow-hidden border border-neutral-200 bg-white shadow-xs">
                <img
                  src={bump.image}
                  alt={bump.alt}
                  className="w-full h-auto object-cover aspect-3/4"
                  loading="lazy"
                />
              </div>

              {/* Headline and Description */}
              <div className="flex-1 text-xs text-neutral-700 leading-relaxed">
                <p className="font-bold text-neutral-900 mb-1">
                  {bump.headline}
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-600">
                  {bump.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

### `src/components/checkout/OrderSummarySection.tsx`

```tsx
import { BASE_PRODUCT, OrderBump } from "./checkout-data";

interface OrderSummarySectionProps {
  baseChecked: boolean;
  selectedBumpList: OrderBump[];
  appliedCoupon: { code: string; discount: number } | null;
  orderTotal: number;
}

export function OrderSummarySection({
  baseChecked,
  selectedBumpList,
  appliedCoupon,
  orderTotal,
}: OrderSummarySectionProps) {
  return (
    <div className="border-t border-neutral-200 pt-3">
      <div className="text-center text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">
        Order summary
      </div>

      <div className="grid grid-cols-12 text-[11px] font-semibold text-neutral-500 pb-1 uppercase">
        <span className="col-span-8">Item</span>
        <span className="col-span-2 text-center">Quantity</span>
        <span className="col-span-2 text-right">Amount</span>
      </div>

      <div className="divide-y divide-neutral-100 text-xs">
        {baseChecked && (
          <div className="grid grid-cols-12 py-1.5 text-neutral-800">
            <span className="col-span-8 font-medium">{BASE_PRODUCT.title}</span>
            <span className="col-span-2 text-center text-neutral-600">1</span>
            <span className="col-span-2 text-right font-semibold text-neutral-900">
              ${BASE_PRODUCT.price.toFixed(2)}
            </span>
          </div>
        )}

        {selectedBumpList.map((bump) => (
          <div
            key={bump.id}
            className="grid grid-cols-12 py-1.5 text-neutral-800"
          >
            <span className="col-span-8 font-medium text-[#b45309]">
              {bump.title.replace(/ · \$\d+.*$/, "")}
            </span>
            <span className="col-span-2 text-center text-neutral-600">1</span>
            <span className="col-span-2 text-right font-semibold text-neutral-900">
              ${bump.price.toFixed(2)}
            </span>
          </div>
        ))}

        {appliedCoupon && (
          <div className="grid grid-cols-12 py-1.5 text-emerald-600">
            <span className="col-span-8 font-medium">
              Discount ({appliedCoupon.code})
            </span>
            <span className="col-span-2 text-center">1</span>
            <span className="col-span-2 text-right font-semibold">
              -${appliedCoupon.discount.toFixed(2)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2.5 border-t border-neutral-300 font-bold text-sm sm:text-base">
        <span className="text-neutral-900">Order Total</span>
        <span className="text-neutral-900 text-base sm:text-lg">
          ${orderTotal.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
```

### `src/components/checkout/PaymentMethodSection.tsx`

```tsx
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
                maxLength={5}
                value={cardExpiry}
                onChange={(e) => {
                  let v = e.target.value.replace(/\D/g, "").slice(0, 4);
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
```

---

## Part 2 mein kya hai

Part 2 (`AI-STUDIO-PROMPT-PART-2.md`) mein ye files hain:
- `src/components/upsell/BrainBoostOffer.tsx` (Brain Boost upsell page)
- `src/pages/Checkout.tsx` (full-width checkout)
- `src/pages/ThankYou.tsx` (receipt + Instagram + email section)
- `src/routes/checkout.tsx`
- `src/routes/brain-boost-offer.tsx`
- `src/routes/thank-you.tsx`

Part 2 ka text bhi paste karo.
