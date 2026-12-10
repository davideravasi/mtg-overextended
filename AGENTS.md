<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Keep public FAQ answers in src/lib/faq-data.ts and render them on /faq with native disclosure elements, so content stays separate from presentation and works without client-side state.
- Homepage and deck-page share images use a 1200×630 rendition of the existing logo and homepage introduction, keeping social previews readable without changing on-page artwork.
- Derive square favicon sizes from the existing brand artwork without stretching; declare their sizes in the root head and version their URLs when artwork changes to avoid stale browser caches.
- Card images use direct cards.scryfall.io URLs from src/lib/card-images.ts (banlist entries pinned to first printings); never per-image Scryfall API calls (429). Set icons come from svgs.scryfall.io via CSS mask.
- All card-specific Scryfall links use cardLink from src/lib/card-images.ts, building both the image URL and destination from one pinned printing UUID so they stay matched without API requests.
- Format content (banlist, legal sets, decks) lives in src/lib/format-data.ts; the page reads from there.
- Store optional deck descriptions with the deck data and display them in the selected deck header so each deck can have its own introduction.
- Use the deck's optional cover card, falling back to its first main-deck card, for both homepage teasers and deck-header artwork; keep it independent of hover or focus so deck identity stays consistent.
- Legal-set links use the set code, with an optional scryfallCode override when the display icon is generic, so links still reach the actual set.
- Visual decklists group cards by type (cardTypes in format-data.ts) and pack them into piles of max 4 via src/lib/deck-piles.ts; each card in a pile is its own link so mixed piles stay usable.
- Theme colors and typography are controlled by semantic tokens in src/styles.css, with the font loaded in the root head; page headings use foreground rather than decorative gradient utilities so theme changes stay consistent.
- The homepage title is an uploaded image with accessible alternative text and its original aspect ratio; do not recreate its lettering with fonts or effects.
- Use action/action-foreground tokens for filled buttons and primary for text accents so soft button colors do not reduce link readability.
- The selected deck on /decks lives in the ?deck=<slug> search param (deckSlug/findDeckBySlug in src/lib/format-data.ts); homepage teasers and deck buttons both navigate through it so any deck can be linked directly, and an unknown value falls back to the first deck.

- Include planeswalkers in the card-type catalog and visual group order so those cards never fall into Other.
- Generate the deck-page share roster from the deck catalog so additions remain reflected in shared previews.
- When a deck is renamed, list its previous ?deck= value in the deck's aliases so links shared earlier keep opening it instead of falling back to the first deck.
- FAQ answers are either a plain string or a list of paragraph/list blocks with optional inline links (types in src/lib/faq-data.ts), rendered by FaqAnswer in the route, so rich answers stay data rather than markup.
- Card lists quoted in FAQ answers are exported arrays checked against bannedCards in src/lib/faq-data.test.ts, so FAQ claims cannot drift from the banlist.
