// Node 22.18+ • npm run cards:import [-- path/to/default-cards.jsonl.gz]
// Run only when the pool or Oracle text changes. Builds use the checked-in snapshot.
import { createReadStream } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { Readable } from "node:stream";
import { createGunzip } from "node:zlib";
import { bannedCards, cardPoolSets, decks } from "../src/lib/format-data.ts";

async function download() {
  const headers = {
    "User-Agent": "OverextendedMagic-CardLibrary/1.0 (https://www.overextendedmagic.com/)",
  };
  const manifest = await fetch("https://api.scryfall.com/bulk-data/default-cards", {
    headers: { ...headers, Accept: "application/json" },
  });
  if (!manifest.ok) throw new Error("Scryfall metadata returned " + manifest.status);
  const { jsonl_download_uri: url } = await manifest.json();
  if (!url?.startsWith("https://data.scryfall.io/"))
    throw new Error("Expected the Scryfall JSONL export");
  const file = await fetch(url, { headers });
  if (!file.ok || !file.body) throw new Error("Scryfall download returned " + file.status);
  return Readable.fromWeb(file.body);
}

// Use the same tie-breaker for the first printing and for variants within a set.
function earlier(card, previous) {
  return (
    !previous ||
    card.released_at < previous.released_at ||
    (card.released_at === previous.released_at &&
      card.collector_number.localeCompare(previous.collector_number, "en", { numeric: true }) < 0)
  );
}

// Keep an English printing for every set filter, plus the original for unfiltered searches.
const pool = new Set(cardPoolSets.map(({ code }) => code));
const printings = new Map();
const originals = new Map();
const source = process.argv[2] ? createReadStream(process.argv[2]) : await download();
const stream = createInterface({ input: source.pipe(createGunzip()), crlfDelay: Infinity });
for await (const line of stream) {
  if (!line.trim()) continue;
  const c = JSON.parse(line);
  if (!c.oracle_id || !c.games.includes("paper") || c.oversized) continue;
  if (
    c.lang !== "en" ||
    !c.image_uris?.normal ||
    c.promo ||
    c.border_color === "gold" ||
    c.layout === "art_series" ||
    c.image_status === "missing"
  )
    continue;
  if (pool.has(c.set)) {
    const editions = printings.get(c.oracle_id) ?? {};
    if (earlier(c, editions[c.set])) editions[c.set] = c;
    printings.set(c.oracle_id, editions);
  }
  if (earlier(c, originals.get(c.oracle_id))) originals.set(c.oracle_id, c);
}

const setNames = {};
const cards = Array.from(printings, ([oracleId, editions]) => {
  const card = originals.get(oracleId);
  if (!card) throw new Error("Missing first printing for " + oracleId);
  setNames[card.set] = card.set_name;
  const sets = {};
  const reprints = {};
  for (const [code, printing] of Object.entries(editions)) {
    sets[code] = printing.rarity;
    setNames[code] = printing.set_name;
    if (printing.id !== card.id) {
      reprints[code] = {
        id: printing.id,
        number: printing.collector_number,
        date: printing.released_at,
      };
    }
  }
  const faces = card.card_faces?.map((face) => ({
    name: face.name,
    type: face.type_line,
    cost: face.mana_cost,
    text: face.oracle_text,
    power: face.power,
    toughness: face.toughness,
    loyalty: face.loyalty,
  }));
  return {
    name: card.name,
    id: card.id,
    first: card.set,
    number: card.collector_number,
    date: card.released_at,
    rarity: card.rarity,
    sets,
    reprints: Object.keys(reprints).length ? reprints : undefined,
    type: card.type_line,
    cost: card.mana_cost,
    mv: card.cmc,
    colors: card.colors.join(""),
    text: card.oracle_text,
    faces,
    keywords: card.keywords.length ? card.keywords : undefined,
    power: card.power ?? faces?.[0].power,
    toughness: card.toughness ?? faces?.[0].toughness,
    loyalty: card.loyalty,
    reserved: card.reserved || undefined,
  };
}).sort((a, b) => a.name.localeCompare(b.name, "en"));

const names = new Set(cards.map((card) => card.name));
const required = [
  ...bannedCards,
  ...decks.flatMap((d) => [...d.main, ...d.side].map(([, name]) => name)),
];
const missing = required.filter((name) => !names.has(name));
const foundSets = new Set(cards.flatMap((card) => Object.keys(card.sets)));
if (names.size !== cards.length || foundSets.size !== pool.size || missing.length) {
  throw new Error("Check set coverage and duplicate or missing cards: " + missing.join(", "));
}
const directory = new URL("../src/data/", import.meta.url);
await mkdir(directory, { recursive: true });
const header = JSON.stringify({ setNames: Object.fromEntries(Object.entries(setNames).sort()) });
const output =
  header.slice(0, -1) +
  ',"cards":[\n' +
  cards.map((card) => JSON.stringify(card)).join(",\n") +
  "\n]}\n";
await writeFile(new URL("card-library.json", directory), output);
console.log(cards.length, "distinct cards,", cards.length - bannedCards.length, "playable");
