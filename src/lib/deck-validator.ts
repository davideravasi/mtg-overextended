import { searchKey, type Library } from "./card-library";
import { bannedCards } from "./format-data";

export type Board = "main" | "side";
type Entry = { quantity: number; name: string; board: Board; line: number };
export type Problem = { title: string; detail: string };
export const maxDeckLength = 50000;
export const minimumMain = 60;
export const maximumSide = 15;

const mainHeader = /^(?:main(?:\s*(?:deck|board))?|deck|md)$/i;
const sideHeader = /^(?:side(?:\s*board)?|sb|companion)$/i;
const otherHeader =
  /^(?:maybeboard|maybe board|considering|acquireboard|tokens?|attractions?|stickers?)$/i;
const category =
  /^(?:creatures?|planeswalkers?|spells?|instants?|sorceries|sorcery|artifacts?|enchantments?|lands?|noncreature spells?|other|tribal|battles?|instants?\s*(?:and|&|\/)\s*sorceries)$/i;

// Arena, MTGO and common deck editors include different headers and printing annotations.
function heading(line: string) {
  return line
    .replace(/^(?:\/\/|#+)\s*/, "")
    .replace(/^\[(.+)\]$/, "$1")
    .replace(/:$/, "")
    .replace(/(?:\(\d+(?:\s+cards?)?\)|\[\d+\]|\d+(?:\s+cards?)?)$/i, "")
    .trim()
    .replace(/:$/, "")
    .trim();
}

function stripPrinting(name: string) {
  return name
    .replace(/^\[[^\]]+\]\s*/, "")
    .replace(/\s+(?:#|\/\/\s*#).*$/, "")
    .replace(/\s+\*(?:F|E|Foil|Etched)\*.*$/i, "")
    .replace(/\s+\[[^\]]+\].*$/, "")
    .replace(/\s+\([a-z0-9_-]{1,10}\)(?:\s+[\w★†*-]+)?(?:\s+\(foil\))?$/i, "")
    .trim();
}

export function parseDecklist(input: string) {
  const entries: Entry[] = [];
  const errors: Problem[] = [];
  const lines = input
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim());
  // Copy decklist on /decks adds a name and a style/color line above the two sections.
  const firstLine = lines.findIndex(Boolean);
  const siteHeader =
    /^.+ · [WUBRG]+$/.test(lines[firstLine + 1] ?? "") &&
    /^Main deck \(\d+\)$/i.test(lines[firstLine + 3] ?? "");
  let section: Board | "ignore" = "main";
  let explicitSide = false;
  let gap = false;
  const breaks: number[] = [];
  for (const [index, raw] of lines.entries()) {
    if (siteHeader && index < firstLine + 3) continue;
    if (!raw) {
      gap = true;
      continue;
    }
    if (raw.length > 500) {
      errors.push({
        title: "Check line " + (index + 1),
        detail: "Use one card name and quantity per line.",
      });
      continue;
    }
    const header = /^\d/.test(raw) ? "" : heading(raw);
    if (mainHeader.test(header)) {
      section = "main";
      gap = false;
      continue;
    }
    if (sideHeader.test(header)) {
      section = "side";
      explicitSide = true;
      gap = false;
      continue;
    }
    if (otherHeader.test(header)) {
      section = "ignore";
      continue;
    }
    if (category.test(header)) {
      gap = false;
      continue;
    }
    if (/^(?:\/\/|#|;)/.test(raw)) continue;
    if (!entries.length && /^(?:About|Name .+|Deck name:.*|Format:.*|Author:.*)$/i.test(raw))
      continue;
    const prefix = raw.match(/^(SB|Sideboard|MB|MD|Mainboard):\s*/i);
    let board = section;
    if (prefix) {
      board = /^s/i.test(prefix[1]!) ? "side" : "main";
      if (board === "side") explicitSide = true;
    }
    if (board === "ignore") continue;
    const row = raw.slice(prefix?.[0].length ?? 0).match(/^(?:x\s*)?(\d+)(?:\s*[x×])?\s+(.+)$/i);
    const quantity = Number(row?.[1]);
    const name = stripPrinting(row?.[2] ?? "");
    if (!name || !Number.isSafeInteger(quantity) || quantity <= 0 || quantity > 99999) {
      errors.push({
        title: "Check line " + (index + 1),
        detail: "“" + raw.slice(0, 100) + "” — use a positive quantity followed by a card name.",
      });
      continue;
    }
    if (gap && entries.length) breaks.push(entries.length);
    gap = false;
    entries.push({ name, quantity, board, line: index + 1 });
  }
  // Arena and MTGO also export a second, unlabeled block after a blank line.
  let inferredSide = false;
  const split = breaks[0];
  if (!explicitSide && breaks.length === 1 && split !== undefined) {
    const total = (rows: Entry[]) => rows.reduce((n, r) => n + r.quantity, 0);
    const first = total(entries.slice(0, split));
    const last = total(entries.slice(split));
    if (first >= minimumMain || (first >= minimumMain - maximumSide && last === maximumSide)) {
      for (const row of entries.slice(split)) row.board = "side";
      inferredSide = true;
    }
  }
  return { entries, errors, inferredSide };
}

function cardKey(name: string) {
  return searchKey(name.replace(/\s+\+\s+/g, " // "))
    .replace(/,/g, "")
    .replace(/\s+/g, " ");
}

type PoolEntry = { name: string; status: "legal" | "banned"; unlimited: boolean };
export function buildCardIndex(library: Library) {
  const index = new Map<string, PoolEntry>();
  for (const card of library.cards) {
    const info: PoolEntry = {
      name: card.name,
      status: "legal",
      unlimited:
        (card.parts.includes("Basic") && card.parts.includes("Land")) ||
        card.name === "Relentless Rats",
    };
    index.set(cardKey(card.name), info);
    // Kamigawa flip cards are usually listed by their unflipped name.
    if (card.faces?.[0] && !card.cost.includes("//")) index.set(cardKey(card.faces[0].name), info);
  }
  for (const name of bannedCards)
    index.set(cardKey(name), { name, status: "banned", unlimited: false });
  return index;
}

export function validateDecklist(input: string, index: ReturnType<typeof buildCardIndex>) {
  const { entries, errors, inferredSide } = parseDecklist(input);
  const totals = { main: 0, side: 0 };
  const cards = new Map<string, { name: string; main: number; side: number; line: number }>();
  for (const entry of entries) {
    const entered = cardKey(entry.name);
    const match = index.get(entered);
    const key = match ? cardKey(match.name) : entered;
    const row = cards.get(key) ?? { name: entry.name, main: 0, side: 0, line: entry.line };
    row[entry.board] += entry.quantity;
    totals[entry.board] += entry.quantity;
    cards.set(key, row);
  }
  const issues: Problem[] = [];
  if (totals.main < minimumMain)
    issues.push({
      title: "Main deck is too small",
      detail: "Add " + (minimumMain - totals.main) + " more to reach the 60-card minimum.",
    });
  if (totals.side > maximumSide)
    issues.push({
      title: "Sideboard is too large",
      detail: "Remove " + (totals.side - maximumSide) + " to stay within the 15-card limit.",
    });
  issues.push(...errors);
  for (const [key, row] of cards) {
    const card = index.get(key);
    const where = [row.main && row.main + " main", row.side && row.side + " sideboard"]
      .filter(Boolean)
      .join(" + ");
    if (!card) {
      issues.push({
        title: row.name,
        detail:
          "Line " +
          row.line +
          " · " +
          where +
          " · Outside the card pool or misspelled. Check the English card name.",
      });
    } else if (card.status === "banned") {
      issues.push({ title: card.name, detail: where + " · Banned in Overextended." });
    } else if (!card.unlimited && row.main + row.side > 4) {
      issues.push({
        title: card.name,
        detail: where + " · Only 4 copies are allowed across the main deck and sideboard.",
      });
    }
  }
  return { ...totals, issues, inferredSide, legal: issues.length === 0 };
}
export type Validation = ReturnType<typeof validateDecklist>;
