import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/upsell")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});
