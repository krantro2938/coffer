import { createFileRoute } from "@tanstack/react-router";
import { LegalDoc } from "@/components/legal";

// The server sends the same title and description with the page (server/internal/app/seo.go).
export const Route = createFileRoute("/dpa")({
  head: () => ({
    meta: [
      { title: "Data processing agreement — Coffer" },
      {
        name: "description",
        content:
          "The GDPR data processing agreement for businesses that collect personal data from their clients through Coffer. It applies automatically.",
      },
    ],
  }),
  component: Dpa,
});

function Dpa() {
  return <LegalDoc which="dpa" />;
}
