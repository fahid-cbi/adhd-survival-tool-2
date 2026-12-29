import { createFileRoute } from "@tanstack/react-router";
import { validateFunnelSearch } from "@/lib/funnel-params";
import Choose from "@/pages/Choose";

export const Route = createFileRoute("/choose")({
  validateSearch: validateFunnelSearch,
  component: Choose,
});
