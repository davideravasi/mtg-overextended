import { createFileRoute } from "@tanstack/react-router";
import { deckSlug, decks } from "@/lib/format-data";
import { siteOrigin } from "@/lib/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          "/",
          "/decks",
          "/cards",
          "/validator",
          "/faq",
          // The first deck is already shown at /decks without a query string.
          ...decks.slice(1).map((deck) => "/decks?deck=" + deckSlug(deck.name)),
        ];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...paths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`),
          "</urlset>",
          "",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
