import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { defaultParseSearch, defaultStringifySearch } from "@tanstack/react-router";
import { bannedCards, cardPoolSets, decks } from "./format-data";
import { cardLink, printingImage } from "./card-images";
import {
  librarySearch,
  prepareLibrary,
  searchCards,
  toggleColor,
  type CardExport,
  type Filters,
} from "./card-library";

const snapshot: CardExport = JSON.parse(readFileSync("src/data/card-library.json", "utf8"));
const { cards } = prepareLibrary(snapshot);
const names = (filters: Filters) => searchCards(cards, filters).map((card) => card.name);

describe("Overextended card pool", () => {
  it("covers every eligible set once per card and applies the current banlist", () => {
    const available = new Set(names({}));
    expect(snapshot.cards.length).toBe(7657);
    expect(available.size).toBe(snapshot.cards.length - bannedCards.length);
    expect(bannedCards.filter((name) => available.has(name))).toEqual([]);
    expect(
      snapshot.cards.every((c) => snapshot.setNames[c.first] && c.id && Object.keys(c.sets).length),
    ).toBe(true);
    expect(new Set(snapshot.cards.flatMap((c) => Object.keys(c.sets)))).toEqual(
      new Set(cardPoolSets.map((s) => s.code)),
    );
    const deckCards = new Set(decks.flatMap((d) => [...d.main, ...d.side].map(([, name]) => name)));
    expect([...deckCards].filter((name) => !available.has(name))).toEqual([]);
  });

  it("shows Academy Rector with its Urza's Destiny printing", () => {
    const [rector] = searchCards(cards, { q: "Academy Rector" });
    expect(rector?.printing).toMatchObject({
      set: "uds",
      id: "4367bc78-0912-4abd-8edd-bc792558d01a",
    });
  });

  it("shows Brainstorm's Ice Age printing and its qualifying Mercadian Masques reprint", () => {
    const [card] = searchCards(cards, { q: "Brainstorm" });
    expect(card?.printing.set).toBe("ice");
    expect(card?.sets).toHaveProperty("mmq");
    const [reprint] = searchCards(cards, { q: "Brainstorm", set: ["mmq"] });
    expect(reprint?.printing).toMatchObject({
      set: "mmq",
      id: "9ff71d13-c4b7-4125-ab10-db4abbb7a074",
    });
  });

  it("shows the first printing by default and restores it when the set is cleared", () => {
    const [card] = searchCards(cards, { q: "Counterspell", set: ["tmp"], rarity: ["common"] });
    expect(card!.printing).toMatchObject({ set: "tmp", rarity: "common", number: "57" });
    const [original] = searchCards(cards, { q: "Counterspell" });
    expect(original!.printing).toMatchObject({ set: "lea", rarity: "uncommon", id: original!.id });
    expect(original!.printing.id).not.toBe(card!.printing.id);
    expect(names({ q: "Counterspell", set: ["tmp"], rarity: ["uncommon"] })).not.toContain(
      "Counterspell",
    );
  });

  it.each([
    ["6ed", "Abduction", "63c82bef-50d6-4d25-bc3f-dda2826fc99c", "55", "1999-04-21"],
    ["7ed", "Abyssal Horror", "ccb42943-f599-4068-a364-a023e70c4ed2", "115", "2001-04-11"],
    ["8ed", "Abyssal Specter", "68672104-44da-491b-930e-a5ec5740f9a4", "117", "2003-07-28"],
    ["9ed", "Adarkar Wastes", "40f61de1-4e49-4640-a495-5abefd96babf", "317", "2005-07-29"],
    ["10e", "Abundance", "46184f97-d5c9-4a98-9fd9-e19057ce9b7e", "249", "2007-07-13"],
  ])("keeps %s artwork and details matched on shared searches", (set, name, id, number, date) => {
    const filters = librarySearch.parse(defaultParseSearch(defaultStringifySearch({ set: [set] })));
    const results = searchCards(cards, filters);
    expect(results.map((c) => c.name)).toEqual(cards.filter((c) => c.sets[set]).map((c) => c.name));
    const card = results.find((c) => c.name === name)!;
    expect(card.printing).toEqual({ set, id, number, date, rarity: card.sets[set] });
    expect(printingImage(card.printing.id)).toContain(id);
    expect(cardLink(card.name, card.printing.id)).toBe("https://scryfall.com/card/" + id);
  });

  it("has a complete printing for every eligible edition, including reprints", () => {
    for (const card of snapshot.cards) {
      for (const code of Object.keys(card.sets)) {
        const print = card.first === code ? card : card.reprints?.[code];
        if (!snapshot.setNames[code] || !print?.id || !print.number || !print.date)
          throw new Error("Missing printing for " + card.name + " in " + code);
      }
    }
  });

  it("respects selection order and rarity without duplicating cards", () => {
    const get = (set: string[], rarity?: string[]) =>
      searchCards(cards, { set, rarity, q: "Drudge Skeletons" }).filter(
        (c) => c.name === "Drudge Skeletons",
      );
    expect(get(["9ed", "7ed"]).map((c) => c.printing.set)).toEqual(["9ed"]);
    expect(get(["7ed", "9ed"]).map((c) => c.printing.set)).toEqual(["7ed"]);
    expect(get(["7ed", "9ed"], ["uncommon"]).map((c) => c.printing.set)).toEqual(["9ed"]);
    expect(get(["7ed", "9ed"], ["rare"])).toEqual([]);
  });

  it("includes timeshifted printings in Time Spiral and matches rarity within one printing", () => {
    expect(searchCards(cards, { q: "Tormods Crypt", set: ["tsp"] })[0]?.printing.set).toBe("tsb");
    expect(names({ q: "Tormods Crypt", set: ["tsp"], rarity: ["special"] })).toContain(
      "Tormod's Crypt",
    );
    expect(names({ q: "Auratog", set: ["tsb"], rarity: ["rare"] })).not.toContain("Auratog");
  });
});

describe("Card Library search", () => {
  it("uses Tribal for type lines and accepts existing Kindred links", () => {
    const filters = librarySearch.parse({ type: ["Kindred"] });
    expect(filters.type).toEqual(["Tribal"]);
    const results = searchCards(cards, filters);
    expect(results).toHaveLength(50);
    expect(results.find((card) => card.name === "Bitterblossom")?.type).toBe(
      "Tribal Enchantment — Faerie",
    );
    expect(results).toEqual(searchCards(cards, { type: ["Tribal"] }));
  });

  it("finds names, split cards and rules text from both faces", () => {
    expect(names({ q: "fire / ice" })[0]).toBe("Fire // Ice");
    expect(names({ q: "Tap target permanent", color: "UR", exact: true })).toContain("Fire // Ice");
    expect(names({ q: "divided as you choose" })).toContain("Fire // Ice");
    expect(names({ q: "counter target spell", cost: "uu", type: ["Instant"] })).toContain(
      "Counterspell",
    );
    expect(names({ cost: "{U}{U}", q: "counterspell" })[0]).toBe("Counterspell");
    expect(names({ q: "Tarmogoyf", type: ["Land"] })).toEqual([]);
  });
  it("supports exact and inclusive colors and colorless cards", () => {
    expect(toggleColor("C", "R")).toBe("R");
    expect(toggleColor("UR", "C")).toBe("C");
    expect(toggleColor("U", "U")).toBeUndefined();
    expect(names({ color: "U" })).toContain("Fire // Ice");
    expect(names({ color: "U", exact: true })).not.toContain("Fire // Ice");
    expect(names({ color: "C", cost: "0", mv: "0", type: ["Artifact"] })).toContain(
      "Tormod's Crypt",
    );
  });
  it("supports creature stats, variable values, keywords and reserved cards", () => {
    expect(names({ power: "*", toughness: "1+*", subtype: ["Lhurgoyf"], mv: "2" })).toContain(
      "Tarmogoyf",
    );
    expect(names({ power: "0", powerOp: "gte" })).not.toContain("Tarmogoyf");
    expect(
      names({
        mv: "3",
        mvOp: "lte",
        power: "3",
        powerOp: "gte",
        toughness: "1",
        keyword: ["Flying"],
        supertype: ["Legendary"],
      }),
    ).toContain("Vendilion Clique");
    expect(names({ set: ["tmp"], reserved: true, type: ["Instant"] })).toContain("Intuition");
    expect(names({ reserved: true })).not.toContain("Counterspell");
  });
  it("keeps sort order independent and round trips a shared search", () => {
    const filters: Filters = {
      color: "U",
      exact: true,
      mv: "0",
      mvOp: "gte",
      type: ["Instant", "Sorcery"],
      sort: "high",
      page: 3,
      view: "list",
    };
    expect(librarySearch.parse(defaultParseSearch(defaultStringifySearch(filters)))).toEqual(
      filters,
    );
    const sorted = searchCards(cards, filters);
    expect(sorted.length).toBeGreaterThan(50);
    expect(sorted.every((card, i) => !i || card.mv <= sorted[i - 1]!.mv)).toBe(true);
    expect(names({ sort: "reverse" })).toEqual(names({}).reverse());
    expect(librarySearch.parse({ type: "bad", page: -3, q: "Tarmogoyf", mvOp: "?" })).toEqual({
      q: "Tarmogoyf",
    });
  });
});
