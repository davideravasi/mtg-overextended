import { createFileRoute } from "@tanstack/react-router";
import { importDeck } from "@/lib/deck-import.server";

export const Route = createFileRoute("/api/deck-import")({
  server: {
    handlers: {
      POST: ({ request }) => importDeck(request),
    },
  },
});
