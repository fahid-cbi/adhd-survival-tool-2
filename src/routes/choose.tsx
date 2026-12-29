import { createFileRoute } from "@tanstack/react-router";
import { validateFunnelSearch } from "@/lib/funnel-params";
import Choose from "@/pages/Choose";

export const Route = createFileRoute("/choose")({
  validateSearch: validateFunnelSearch,
  // The route owns every tag in <head> so the server HTML and the first client
  // render are identical. Without it, a host or platform that injects its own
  // robots tag (preview deployments do) leaves an extra <head> child that
  // React cannot hydrate.
  head: () => ({
    meta: [{ name: "robots", content: "index, follow" }],
  }),
  component: Choose,
});
