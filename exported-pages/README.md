# Exported Pages — Checkout, Brain Boost Offer, Thank You

Ye 3 pages hain jo AI Studio project mein bane hain. Inhe kisi bhi
dusre AI Studio (TanStack Start) project mein copy kar sakte ho.

## Sab se asaan tareeqa: Copy-Paste Prompt

Naye AI Studio project ke chat mein ye do files ka text paste karo:

1. **`AI-STUDIO-PROMPT-PART-1.md`** — setup instructions + checkout-data,
   OrderBumpsSection, OrderSummarySection, PaymentMethodSection
2. **`AI-STUDIO-PROMPT-PART-2.md`** — BrainBoostOffer, Checkout, ThankYou
   pages + 3 route files + replace summary table

AI Studio khud Payments enable karke products add karega, phir ye pages
bana dega. Aap ko sirf product IDs aur images replace karne hain.

## Folder structure (src/ ke andar daalo)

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

## ZAROORI — ye cheezein change karni hain naye project mein

### 1. Product IDs (checkout-data.ts)
`src/components/checkout/checkout-data.ts` mein har product ka
`productId` aur `priceId` apne naye sub-account ke catalog se
replace karo:

- `BASE_PRODUCT` — main toolkit product
- `ORDER_BUMPS` — 3 order bump products (battle-pack, sensory-toolkit, school-pack)

IDs `More → Payments → Catalog` se milengi. Ya AI Studio ko bolo
"products list karo" to wo `list_payment_products` se nikal dega.

### 2. Brain Boost product IDs (BrainBoostOffer.tsx)
File ke top par:
```ts
const BRAIN_BOOST_PRODUCT_ID = "6b0d9efea9d8bbbc6381e98a";
const BRAIN_BOOST_PRICE_ID  = "6b0d9effa9d8bbbc6381e992";
```
Inhe naye "Brain Boost Cards" ($12, one-time) product se replace karo.

### 3. Images
- `checkout-data.ts` mein order bump images (`vibe.filesafe.space/...`)
- `BrainBoostOffer.tsx` mein `CARDS_MOCK_IMAGE` (cards fan image)
- `EMBLEM_URL` (MMU logo) — ye public URL hai, waise hi chalega

Agar naye project mein images upload karo to unke URLs replace kar do.

### 4. Payments enable karo
Naye project mein `More → Payments` enable karo aur products catalog
mein add karo. Bina iske checkout block kaam nahi karega.

### 5. Tracking / locationId (Checkout.tsx)
`handleCompleteOrder` mein `locationId: "xWSBzdJJ6NYTrKHfisEx"`
purane sub-account ka hai. Naye sub-account ka locationId daalo,
ya ye tracking block hata do agar zaroorat nahi.

## Dependencies (pehle se installed hote hain AI Studio mein)
- `@tanstack/react-router` (Link, useNavigate)
- `sonner` (toast)
- `lucide-react` (icons)
- `@/integrations/payments` (PaymentUpsellBlock, readCheckoutOrder) —
  ye Payments enable hone par auto-install hota hai

## Note
- Checkout abhi custom form hai (name/email/phone + card fields).
  Agar native hosted checkout use karna ho to `PaymentCheckoutBlock`
  import karo aur form ki jagah mount kar do — skill docs mein
  pattern diya hua hai.
- Thank You page `readCheckoutOrder()` se sirf wahi order dikhata hai
  jo buyer ne actually kiya (browser tab mein stored).
