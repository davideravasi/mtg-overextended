// Resolve only deck IDs. The server builds each provider request from a fixed base URL.
export function deckSource(value: string) {
  const raw = value.trim();
  if (!raw || raw.length > 2048 || /\s/.test(raw)) return;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
  } catch {
    return;
  }
  if (url.username || url.password || url.port) return;
  const host = url.hostname.replace(/^www\./, "");
  if (host === "moxfield.com") {
    const id = url.pathname.match(/^\/decks\/([\w-]+)(?:\/.*)?$/i)?.[1];
    if (id) return { provider: "Moxfield", id, url: "https://moxfield.com/decks/" + id } as const;
  }
  if (host === "archidekt.com") {
    const id = url.pathname.match(/^\/decks\/(\d+)(?:\/.*)?$/i)?.[1];
    if (id) return { provider: "Archidekt", id, url: "https://archidekt.com/decks/" + id } as const;
  }
  if (host === "tappedout.net") {
    const id = url.pathname.match(/^\/mtg-decks\/([\w-]+)\/?$/i)?.[1];
    if (id)
      return {
        provider: "TappedOut",
        id,
        url: "https://tappedout.net/mtg-decks/" + id + "/",
      } as const;
  }
  return undefined;
}
export type DeckSource = NonNullable<ReturnType<typeof deckSource>>;
