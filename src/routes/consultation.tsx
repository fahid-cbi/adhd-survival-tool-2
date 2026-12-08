import { createFileRoute } from "@tanstack/react-router";
import Consultation from "@/pages/Consultation";

export const Route = createFileRoute("/consultation")({
  component: Consultation,
});
