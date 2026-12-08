import { createFileRoute } from "@tanstack/react-router";
import TherapySupplies from "@/pages/TherapySupplies";

export const Route = createFileRoute("/lindseys-favorites")({
  component: TherapySupplies,
});
