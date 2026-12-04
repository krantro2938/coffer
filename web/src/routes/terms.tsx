import { createFileRoute } from "@tanstack/react-router";
import { LegalDoc } from "@/components/legal";

// The server sends the same title and description with the page (server/internal/app/seo.go).
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of service — Coffer" },
      { name: "description", content: "The terms on which Coffer is offered." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return <LegalDoc which="terms" />;
}
