import { createFileRoute } from "@tanstack/react-router";
import Choose from "@/pages/Choose";

export const Route = createFileRoute("/choose")({
  component: Choose,
});
