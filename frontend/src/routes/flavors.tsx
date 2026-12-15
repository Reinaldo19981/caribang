import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/flavors")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
