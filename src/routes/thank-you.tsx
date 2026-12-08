import { createFileRoute } from "@tanstack/react-router";
import ThankYou from "@/pages/ThankYou";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | Your ADHD Survival Toolkit Is Ready" },
      {
        name: "description",
        content:
          "Download your ADHD Survival Toolkit for Parents PDF and start with Find It Fast, the easiest first tool for daily meltdowns.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Thank You | Your Toolkit Is Ready" },
      {
        property: "og:description",
        content:
          "Your ADHD Survival Toolkit for Parents is ready to download and print tonight.",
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
