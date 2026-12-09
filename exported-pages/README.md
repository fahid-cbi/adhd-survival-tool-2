# Exported Pages — Checkout, Brain Boost Offer, Thank You

Ye 3 pages hain jo is AI Studio project mein bane hain. Ye prompt
**SAME project** ke liye hai — Payments already enabled hai, products
catalog mein already add hain, locationId aur images real hain.

## Sab se asaan tareeqa: Copy-Paste Prompt

Naye AI Studio project ke chat mein ye do files ka text paste karo:

1. **`AI-STUDIO-PROMPT-PART-1.md`** — checkout-data, OrderBumpsSection,
   OrderSummarySection, PaymentMethodSection (sab real IDs ke saath)
2. **`AI-STUDIO-PROMPT-PART-2.md`** — BrainBoostOffer, Checkout, ThankYou
   pages + 3 route files + real IDs table

Koi `REPLACE_WITH_*` placeholder nahi — sab product IDs, locationId aur
images real hain. AI Studio ye files exact same code ke saath bana dega.

## Folder structure (src/ ke andar)

```
src/
├── routes/
│   ├── checkout.tsx
│   ├── brain-boost-offer.tsx
│   └── thank-you.tsx
├── pages/
│   ├── Checkout.tsx
│   └── ThankYou.tsx
└── components/
    ├── checkout/
    │   ├── checkout-data.ts
    │   ├── OrderBumpsSection.tsx
    │   ├── OrderSummarySection.tsx
    │   └── PaymentMethodSection.tsx
    └── upsell/
        └── BrainBoostOffer.tsx
```

## Flow

```
/checkout  →  /brain-boost-offer  →  /thank-you
```

## Real IDs (already mapped — no changes needed)

| Product | productId | priceId |
|---|---|---|
| The ADHD Survival Toolkit ($27) | `6acd1f2fa332b9e6cd1f9adf` | `6acd1f2fa332b9e6cd1f9ae7` |
| Homework & Screens Battle Pack ($9) | `6aea28e6c8660af2460ce463` | `6aea28e6c8660af2460ce46b` |
| Sensory Seeker Survival Toolkit ($17) | `6aac2dab4c5e7b0f3e5541aa` | `6adfff342ce8699986a64806` |
| The School Pack ($9) | `6afa2bed3c710e6aa116318b` | `6afa2bed3c710e6aa1163198` |
| Brain Boost Cards ($12) | `6b0d9efea9d8bbbc6381e98a` | `6b0d9effa9d8bbbc6381e992` |

- **locationId**: `xWSBzdJJ6NYTrKHfisEx` (Checkout.tsx tracking payload)
- **Images**: sab real URLs hain (vibe.filesafe.space + leadconnectorhq),
  koi change nahi.

## Dependencies (pehle se installed hain AI Studio mein)
- `@tanstack/react-router` (Link, useNavigate)
- `sonner` (toast)
- `lucide-react` (icons)
- `@/integrations/payments` (PaymentUpsellBlock, readCheckoutOrder) —
  Payments enable hone par auto-install hota hai

## Notes
- Checkout custom form hai (name/email/phone + card). Native hosted
  checkout chahiye to `PaymentCheckoutBlock` mount karo form ki jagah.
- Thank You page `readCheckoutOrder()` se sirf wahi order dikhata hai jo
  buyer ne actually kiya (browser tab mein stored).
- Brain Boost page ke dono orange buttons native `PaymentUpsellBlock`
  (one-click upsell) ko trigger karte hain, aur "No thanks" link seedha
  `/thank-you` par jaata hai.
