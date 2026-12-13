import { z } from "zod";
import { deckSource, type DeckSource } from "./deck-source";
import { maxDeckLength, type Board } from "./deck-validator";

const name = z
  .string()
  .trim()
  .min(1)
  .max(240)
  .regex(/^[^\r\n]+$/);
const quantity = z.number().int().positive().max(99999);
type Rows = Record<Board, string[]>;
const moxBoard = z.object({
  cards: z.record(z.string(), z.object({ quantity, card: z.object({ name }) })),
});
const moxDeck = z.object({
  boards: z.object({
    mainboard: moxBoard,
    sideboard: moxBoard,
    commanders: moxBoard.optional(),
    companions: moxBoard.optional(),
  }),
});
const archDeck = z.object({
  categories: z
    .array(z.object({ name: z.string(), includedInDeck: z.boolean().optional() }))
    .optional(),
  cards: z.array(
    z.object({
      quantity,
      categories: z.array(z.string()),
      card: z.object({ oracleCard: z.object({ name }) }),
      deletedAt: z.string().nullish(),
      companion: z.boolean().nullish(),
    }),
  ),
});
const widget = z.object({ board: z.string(), cards: z.string().min(1) });

function readMoxfield(data: unknown, rows: Rows) {
  const { boards } = moxDeck.parse(data);
  if (Object.keys(boards.commanders?.cards ?? {}).length)
    throw new Error("Unsupported commander board");
  for (const [board, items] of [
    ["main", boards.mainboard.cards],
    ["side", boards.sideboard.cards],
  ] as const) {
    for (const entry of Object.values(items))
      rows[board].push(entry.quantity + " " + entry.card.name);
  }
  // Companion cards also occupy a sideboard slot in Constructed.
  for (const entry of Object.values(boards.companions?.cards ?? {})) {
    if (!Object.values(boards.sideboard.cards).some((c) => c.card.name === entry.card.name))
      rows.side.push(entry.quantity + " " + entry.card.name);
  }
}

function readArchidekt(data: unknown, rows: Rows) {
  const deck = archDeck.parse(data);
  const excluded = new Set(["maybeboard", "considering", "tokens", "acquireboard"]);
  for (const tag of deck.categories ?? [])
    if (tag.includedInDeck === false) excluded.add(tag.name.toLowerCase());
  for (const entry of deck.cards) {
    if (entry.deletedAt) continue;
    const tags = entry.categories.map((c) => c.toLowerCase());
    const side = tags.includes("sideboard") || entry.companion;
    if (!side && tags.some((tag) => excluded.has(tag))) continue;
    rows[side ? "side" : "main"].push(entry.quantity + " " + entry.card.oracleCard.name);
  }
}

function plainText(value: string) {
  return value
    .replace(/<[^>]*>/g, "")
    .trim()
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, code: string) =>
      String.fromCodePoint(Number(code.toLowerCase().replace(/^x/, "0x"))),
    )
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

function readTappedOut(data: unknown, rows: Rows) {
  // The official widget's flat cards field loses board membership. Its grouped
  // list has a heading for each section, sometimes with the sideboard first.
  const { board, cards } = widget.parse(data);
  let group: Board | "ignore" | undefined;
  let total = 0;
  for (const match of board.matchAll(/<(h3|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const content = match[2]!;
    if (match[1]!.toLowerCase() === "h3") {
      const heading = plainText(content);
      group = /^sideboard\b/i.test(heading)
        ? "side"
        : /^(?:maybeboard|tokens?)\b/i.test(heading)
          ? "ignore"
          : "main";
      continue;
    }
    const count = quantity.parse(Number(content.match(/^\s*(\d+)\s*x/i)?.[1]));
    const link = content.match(/<a\b[^>]*>([\s\S]*?)<\/a>/i)?.[1];
    if (!group || !link) throw new Error("Missing card or heading");
    total += count;
    if (group !== "ignore") rows[group].push(count + " " + name.parse(plainText(link)));
  }
  const expected = cards
    .split("||")
    .filter(Boolean)
    .reduce((sum, line) => sum + Number(line.match(/^\s*(\d+)/)?.[1]), 0);
  if (expected !== total) throw new Error("Incomplete card list");
}

export function importText(source: DeckSource, data: unknown) {
  const rows: Rows = { main: [], side: [] };
  const parse = { Moxfield: readMoxfield, TappedOut: readTappedOut, Archidekt: readArchidekt };
  parse[source.provider](data, rows);
  const list = ["Main deck", ...rows.main, "", "Sideboard", ...rows.side].join("\n");
  if (!rows.main.length || list.length > maxDeckLength) throw new Error("No usable main deck");
  return list;
}

function requestFor(source: DeckSource) {
  // Only contact Moxfield after they approve an integration identifier.
  const agent =
    source.provider === "Moxfield"
      ? process.env["MOXFIELD_USER_AGENT"]
      : "OverextendedMagic/1.0 (https://www.overextendedmagic.com)";
  if (!agent) return null;
  const headers = { "User-Agent": agent, Accept: "application/json" };
  // Workers supports manual redirects across compatibility dates. The !ok check
  // rejects any 3xx response without following it to another URL.
  const options = { headers, redirect: "manual", signal: AbortSignal.timeout(12000) } as const;
  switch (source.provider) {
    case "Archidekt":
      return fetch("https://archidekt.com/api/decks/" + source.id + "/", options);
    case "Moxfield":
      return fetch("https://api2.moxfield.com/v3/decks/all/" + source.id, options);
    case "TappedOut":
      return fetch("https://tappedout.net/api/deck/widget/", {
        ...options,
        method: "POST",
        body: new URLSearchParams({ deck: source.id, cols: "1" }),
      });
  }
}

async function readJson(message: Response | Request, limit: number): Promise<unknown> {
  const reader = message.body?.getReader();
  if (!reader) throw new Error("Empty response");
  let remaining = limit;
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    remaining -= value.byteLength;
    if (remaining < 0) {
      await reader.cancel();
      throw new Error("Message too large");
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

export async function importDeck(request: Request) {
  const respond = (body: { error: string } | { list: string }, status: number) =>
    Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return respond({ error: "Expected a deck link." }, 415);
  const input = await readJson(request, 4096).catch(() => null);
  const source = typeof input === "string" ? deckSource(input) : undefined;
  if (!source)
    return respond({ error: "Use a public Moxfield, TappedOut or Archidekt deck link." }, 400);
  const site = source.provider;
  try {
    const response = await requestFor(source);
    if (!response)
      return respond(
        {
          error:
            "Moxfield requires approval for direct imports. You can still check this deck using its text export.",
        },
        503,
      );
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 404)
        return respond(
          {
            error:
              site + " couldn’t find this public deck. Check the link or the deck’s visibility.",
          },
          404,
        );
      if (response.status === 429)
        return respond(
          { error: site + " is limiting imports. Try again later or paste your list." },
          429,
        );
      return respond(
        {
          error:
            site +
            " didn’t allow this import. The deck may be private or the site may restrict access.",
        },
        502,
      );
    }
    const payload = await readJson(response, 5_000_000);
    return respond({ list: importText(source, payload) }, 200);
  } catch {
    return respond(
      { error: "Couldn’t read a complete deck from " + site + ". No cards were validated." },
      502,
    );
  }
}
