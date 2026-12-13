import { z } from "zod";
import { bannedCards, cardPoolSets } from "./format-data";

export type CardFace = {
  name: string;
  type: string;
  cost: string;
  text?: string;
  power?: string;
  toughness?: string;
  loyalty?: string;
};
export type LibraryCard = CardFace & {
  id: string;
  first: string;
  number: string;
  date: string;
  rarity: string;
  sets: Record<string, string>;
  mv: number;
  colors: string;
  faces?: CardFace[];
  keywords?: string[];
  reserved?: boolean;
};
export type CardExport = { cards: LibraryCard[]; setNames: Record<string, string> };
export const pageSize = 36;
export const colors = { W: "White", U: "Blue", B: "Black", R: "Red", G: "Green", C: "Colorless" };
export const types = [
  "Creature",
  "Sorcery",
  "Instant",
  "Enchantment",
  "Artifact",
  "Land",
  "Planeswalker",
  "Tribal",
] as const;
// Keep links shared under the current Oracle name working with the period label.
const cardType = z.preprocess((value) => (value === "Kindred" ? "Tribal" : value), z.enum(types));
export const supertypes = ["Legendary", "Basic", "Snow"];
export const rarities = ["common", "uncommon", "rare", "special"];
export const comparisons = { eq: "=", gte: "≥", lte: "≤" };
export type Comparison = keyof typeof comparisons;
export const sortLabels = {
  name: "Name A–Z",
  reverse: "Name Z–A",
  mv: "Mana value ↑",
  high: "Mana value ↓",
  oldest: "Oldest first",
  newest: "Newest first",
};
export const setLabels = new Map(cardPoolSets.map(({ code, name }) => [code, name]));
const optionalString = z.coerce.string().max(120).optional().catch(undefined);
const choice = z.enum(["eq", "gte", "lte"]).optional().catch(undefined);
const stat = z.coerce
  .string()
  .regex(/^(?:-?\d{1,2}|(?:1\+)?\*)$/)
  .optional()
  .catch(undefined);
const values = z.array(z.string().max(60)).max(50).optional().catch(undefined);

// TanStack Router encodes multi-select filters as arrays in shareable URLs.
export const librarySearch = z.object({
  q: optionalString,
  color: z
    .string()
    .regex(/^(?:[WUBRG]{1,5}|C)$/)
    .optional()
    .catch(undefined),
  exact: z.boolean().optional().catch(undefined),
  type: z.array(cardType).max(types.length).optional().catch(undefined),
  set: values,
  rarity: values,
  supertype: values,
  subtype: values,
  keyword: values,
  mv: z.coerce
    .string()
    .regex(/^\d{1,2}$/)
    .optional()
    .catch(undefined),
  power: stat,
  toughness: stat,
  mvOp: choice,
  powerOp: choice,
  toughnessOp: choice,
  cost: optionalString,
  reserved: z.boolean().optional().catch(undefined),
  sort: z.enum(["name", "reverse", "mv", "high", "oldest", "newest"]).optional().catch(undefined),
  page: z.coerce.number().int().positive().optional().catch(undefined),
  view: z.enum(["list"]).optional().catch(undefined),
});
export type Filters = z.infer<typeof librarySearch>;
export type MultiField = "set" | "rarity" | "supertype" | "subtype" | "keyword";
export type StatField = "mv" | "power" | "toughness";

export function toggle<T>(list: T[] = [], value: T) {
  const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  return next.length ? next : undefined;
}

export function toggleColor(current: string = "", color: string) {
  if (color === "C") return current === "C" ? undefined : "C";
  return toggle(current.replace("C", "").split(""), color)?.join("");
}

export function searchKey(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/æ/g, "ae")
    .replace(/['’]/g, "")
    .replace(/\s*\/+\s*/g, "/")
    .trim();
}

function costKey(value: string) {
  return value.toUpperCase().replace(/[{}\s]/g, "");
}

export function prepareLibrary(data: CardExport) {
  const banned = new Set(bannedCards);
  const cards = data.cards
    .filter((c) => !banned.has(c.name))
    .map((card) => {
      const type = card.type.replace(/\bKindred\b/g, "Tribal");
      const lines = type.split(" // ").map((line) => line.split(" — "));
      const parts = lines.flatMap((line) => line[0]!.split(" "));
      const subtypes = lines.flatMap((line) => line[1]?.split(" ") ?? []);
      const oracle = card.faces?.map((face) => face.text).join("\n") ?? card.text ?? "";
      return {
        ...card,
        type,
        parts,
        subtypes,
        nameKey: searchKey(card.name),
        oracleKey: searchKey(oracle),
        costKey: costKey(card.cost),
      };
    });
  return {
    cards,
    setNames: data.setNames,
    subtypes: [...new Set(cards.flatMap((c) => c.subtypes))].sort(),
    keywords: [...new Set(cards.flatMap((c) => c.keywords ?? []))].sort(),
  };
}
export type Library = ReturnType<typeof prepareLibrary>;

function compare(
  value: number | string | undefined,
  wanted: string | undefined,
  op: Comparison = "eq",
) {
  if (!wanted) return true;
  if (value === undefined) return false;
  if (op === "eq") return String(value) === wanted;
  return op === "gte" ? Number(value) >= Number(wanted) : Number(value) <= Number(wanted);
}

export function searchCards(cards: Library["cards"], f: Filters) {
  const query = searchKey(f.q ?? "");
  const cost = costKey(f.cost ?? "");
  const colors = f.color?.split("") ?? [];
  const matches = cards.filter((c) => {
    if (query && !c.nameKey.includes(query) && !c.oracleKey.includes(query)) return false;
    if (f.color === "C" ? c.colors.length > 0 : colors.some((color) => !c.colors.includes(color)))
      return false;
    if (f.exact && colors.length && f.color !== "C" && colors.length !== c.colors.length)
      return false;
    if (f.type?.length && !f.type.some((type) => c.parts.includes(type))) return false;
    if (f.supertype?.some((type) => !c.parts.includes(type))) return false;
    if (f.subtype?.some((type) => !c.subtypes.includes(type))) return false;
    if (f.keyword?.some((key) => !c.keywords?.includes(key))) return false;
    if (f.reserved && !c.reserved) return false;
    if (cost && cost !== c.costKey) return false;
    if (
      !compare(c.mv, f.mv, f.mvOp) ||
      !compare(c.power, f.power, f.powerOp) ||
      !compare(c.toughness, f.toughness, f.toughnessOp)
    )
      return false;
    // The selected rarity must occur in the selected set.
    if (f.set?.length || f.rarity?.length) {
      return Object.entries(c.sets).some(
        ([code, rarity]) =>
          (!f.set?.length || f.set.includes(code) || (code === "tsb" && f.set.includes("tsp"))) &&
          (!f.rarity?.length || f.rarity.includes(rarity)),
      );
    }
    return true;
  });
  // Source rows are alphabetized. Stable sorting keeps ties in name order.
  switch (f.sort) {
    case "name":
      return matches;
    case "reverse":
      return matches.reverse();
    case "mv":
      return matches.sort((a, b) => a.mv - b.mv);
    case "high":
      return matches.sort((a, b) => b.mv - a.mv);
    case "oldest":
      return matches.sort((a, b) => a.date.localeCompare(b.date));
    case "newest":
      return matches.sort((a, b) => b.date.localeCompare(a.date));
    default: {
      if (!query) return matches;
      const rank = (name: string) =>
        name === query ? 0 : name.startsWith(query) ? 1 : name.includes(query) ? 2 : 3;
      return matches.sort((a, b) => rank(a.nameKey) - rank(b.nameKey));
    }
  }
}
