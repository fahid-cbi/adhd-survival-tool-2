import { createFileRoute } from "@tanstack/react-router";
import { validatePaymentReturnSearch } from "@/lib/funnel-params";

import { BrainBoostOffer } from "@/components/upsell/BrainBoostOffer";

export const Route = createFileRoute("/brain-boost-offer")({
  // Post-payment step: keep the payment-return params so the sealed one-click
  // upsell block can finish the charge.
  validateSearch: validatePaymentReturnSearch,
  head: () => ({
    meta: [
      { title: "Brain Boost Cards: One-Time Offer | Modern Mom University" },
      {
        name: "description",
        content:
          "Add Brain Boost Cards for $12 with one click. 36 daily brain cards and 2 bonuses for your child, from an OT and ADHD mom.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "Brain Boost Cards: One-Time Offer",
      },
      {
        property: "og:description",
        content:
          "3 minutes a day to help your child focus, learn and calm down. Add Brain Boost Cards for $12.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,500&display=swap",
      },
    ],
  }),
  component: BrainBoostOffer,
});
