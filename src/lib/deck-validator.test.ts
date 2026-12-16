import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { prepareLibrary, type CardExport } from "./card-library";
import { bannedCards, decks } from "./format-data";
import { formatDecklist } from "./deck-piles";
import { buildCardIndex, validateDecklist } from "./deck-validator";

const data: CardExport = JSON.parse(readFileSync("src/data/card-library.json", "utf8"));
const index = buildCardIndex(prepareLibrary(data));
const check = (text: string) => validateDecklist(text, index);

describe("Decklist Validator", () => {
  it.each(decks)("reads the website’s copy of $name", (deck) => {
    const report = check(formatDecklist(deck));
    expect(report.issues).toEqual([]);
    expect(report).toMatchObject({ main: 60, side: 15, legal: true });
  });
  it("allows extra main cards, zero sideboard cards, basic lands and Relentless Rats", () => {
    expect(check("32 Snow-Covered Swamp\n30 Relentless Rats")).toMatchObject({
      main: 62,
      side: 0,
      legal: true,
    });
    expect(check("60 Island\nSideboard\n15 Forest").legal).toBe(true);
    expect(check("60 Wastes").legal).toBe(false);
  });
  it("flags both size errors separately", () => {
    const report = check("59 Island\nSideboard: 16\n16 Plains");
    expect(report).toMatchObject({ main: 59, side: 16, legal: false });
    expect(report.issues).toHaveLength(2);
  });
  it("rejects every banned card, including a reprint in the sideboard", () => {
    for (const name of bannedCards) {
      expect(check("60 Swamp\nSB: 1 " + name + " (VMA) 4").issues[0]?.detail, name).toContain(
        "Banned",
      );
    }
    expect(check("60 Island\nSB: 1 Show and Tell").legal).toBe(true);
  });
  it("allows up to four copies of Academy Rector across both boards", () => {
    const main = "57 Plains\n3 Academy Rector";
    expect(check(main + "\nSB: 1 Academy Rector").legal).toBe(true);
    expect(check(main + "\nSB: 2 Academy Rector").legal).toBe(false);
  });
  it("counts all printings of Brainstorm toward the same four-copy limit", () => {
    const main = "57 Island\n3 Brainstorm (ICE) 61";
    expect(check(main + "\nSB: 1 Brainstorm (MMQ) 61").legal).toBe(true);
    const extra = check(main + "\nSB: 2 Brainstorm (MMQ) 61");
    expect(extra.legal).toBe(false);
    expect(extra.issues[0]?.detail).toContain("3 main + 2 sideboard");
  });
  it("merges quantities across printings, sections and spelling variants", () => {
    expect(check("56 Island\n4x Counterspell (mh2) 12 [Counters]").legal).toBe(true);
    expect(check("56 Island\n4 Counterspell [7ED]\nSideboard [15]\n15 Island")).toMatchObject({
      main: 60,
      side: 15,
      legal: true,
    });
    const report = check(
      "Deck\n56 Island (WOE) 270\n2x Counterspell (MH2) 267 *F*\n2 [TMP] counterspell\nSB: 1x COUNTERSPELL [7ED]",
    );
    expect(report).toMatchObject({ main: 60, side: 1, legal: false });
    expect(report.issues[0]?.detail).toContain("4 main + 1 sideboard");
    expect(check("56 Island\n4 Fire / Ice\nSideboard\n1 Fire // Ice").legal).toBe(false);
    expect(
      check(
        "56 Island\n4 Erayo, Soratami Ascendant\n1 Erayo, Soratami Ascendant // Erayo's Essence",
      ).legal,
    ).toBe(false);
    expect(check("56 Island\n4 Orim’s Chant\n1 Orims Chant").legal).toBe(false);
  });
  it("recognizes Arena, MTGO and typed lists, headers, comments and ignored boards", () => {
    const report = check(
      "Name My list\r\nDeck\r\nLands (56)\r\n56 Island\r\n\r\nInstants (4)\r\n4x Fire // Ice (APC) 128\r\n\r\n// Sideboard\r\n2 Annul # counter\r\nMaybeboard\r\n4 Frantic Search",
    );
    expect(report).toMatchObject({ main: 60, side: 2, legal: true });
    expect(check("56 Island\n4 Fire/Ice\n\n3 Annul\n2 Daze")).toMatchObject({
      legal: true,
      main: 60,
      side: 5,
      inferredSide: true,
    });
    expect(check("59 Plains\n\n15 Swamp")).toMatchObject({ main: 59, side: 15, legal: false });
    expect(check("75 Island")).toMatchObject({ main: 75, side: 0, inferredSide: false });
  });
  it("does not give a green light to missing names, unreadable quantities or unknown cards", () => {
    expect(check("").legal).toBe(false);
    const report = check("60 Forest\n-1 Plains\n0 Island\n4\n2 Lightning Bolt\nOne Time Walk");
    expect(report.legal).toBe(false);
    expect(report.issues).toHaveLength(5);
    expect(report.issues.at(-1)).toMatchObject({
      title: "Lightning Bolt",
      detail: expect.stringContaining("Line 5"),
    });
  });
});
