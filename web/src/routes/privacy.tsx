import { createFileRoute } from "@tanstack/react-router";
import { LegalDoc } from "@/components/legal";

// The server sends the same title and description with the page (server/internal/app/seo.go).
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — Coffer" },
      {
        name: "description",
        content: "What Coffer knows about you, what it cannot know, and who else is involved.",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return <LegalDoc which="privacy" />;
}
