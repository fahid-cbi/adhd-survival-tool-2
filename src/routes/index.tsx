import { createFileRoute } from "@tanstack/react-router";
import SensorySeeker from "@/pages/SensorySeeker";

export const Route = createFileRoute("/")({
  component: SensorySeeker,
});
