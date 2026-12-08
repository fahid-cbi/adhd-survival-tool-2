import { createFileRoute } from "@tanstack/react-router";
import Intake from "@/pages/Intake";

export const Route = createFileRoute("/intake")({
  component: Intake,
});
