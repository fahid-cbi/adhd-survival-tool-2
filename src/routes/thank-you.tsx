import { createFileRoute } from "@tanstack/react-router";
import ThankYou from "@/pages/ThankYou";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | Your ADHD Survival Toolkit Is On Its Way" },
      {
        name: "description",
        content:
          "Your ADHD Survival Toolkit for Parents PDF has been sent to your email. Check your inbox, Promotions tab, and Spam folder, then follow @modernmomuniversity on Instagram.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "Thank You | Your Toolkit Is On Its Way",
      },
      {
        property: "og:description",
        content:
          "Your ADHD Survival Toolkit for Parents PDF has been emailed to you. Check your inbox, Promotions, and Spam folder.",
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
