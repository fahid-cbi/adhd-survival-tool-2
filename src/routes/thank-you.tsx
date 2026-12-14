import { createFileRoute } from "@tanstack/react-router";
import { validatePaymentReturnSearch } from "@/lib/funnel-params";
import ThankYou from "@/pages/ThankYou";

export const Route = createFileRoute("/thank-you")({
  // Post-payment step: keep the payment-return params intact.
  validateSearch: validatePaymentReturnSearch,
  head: () => ({
    meta: [
      { title: "Thank You | Your Order Is Complete" },
      {
        name: "description",
        content:
          "Your order is complete. Find your receipt and digital products in your inbox, check Promotions and Spam, then follow @modernmomuniversity on Instagram.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "Thank You | Your Order Is Complete",
      },
      {
        property: "og:description",
        content:
          "Your order is complete. Your digital products are on their way to your inbox.",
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
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: ThankYou,
});
