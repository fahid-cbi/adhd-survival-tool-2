import { createFileRoute } from "@tanstack/react-router";
import { validateFunnelSearch } from "@/lib/funnel-params";
import Checkout from "@/pages/Checkout";

export const Route = createFileRoute("/checkout")({
  validateSearch: validateFunnelSearch,
  head: () => ({
    meta: [
      { title: "Checkout | The ADHD Survival Toolkit for Parents" },
      {
        name: "description",
        content:
          "Complete your order for The ADHD Survival Toolkit for Parents and optional upgrade packs. Instant download with a 56-page toolkit and 4 wall posters.",
      },
      // Owned here so <head> matches the server render exactly (a host-injected
      // robots tag would otherwise be an extra child during hydration).
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: "Checkout | The ADHD Survival Toolkit for Parents",
      },
      {
        property: "og:description",
        content:
          "Complete your order for The ADHD Survival Toolkit for Parents and optional upgrade packs. Instant download with a 56-page toolkit and 4 wall posters.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});
