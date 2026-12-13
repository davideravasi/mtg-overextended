import { afterEach, describe, it, expect, vi } from "vitest";
import { deckSource } from "./deck-source";
import { importText, importDeck } from "./deck-import.server";
import { parseDecklist } from "./deck-validator";

const mox = "https://www.moxfield.com/decks/abc-DEF_234?utm=share#page";
const arch = "https://archidekt.com/decks/2255195/modern_burn";
const tapped = "https://tappedout.net/mtg-decks/red-deck-wins-203/";
function request(url: string) {
  return new Request("https://www.overextendedmagic.com/api/deck-import", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(url),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("public deck imports", () => {
  it("uses only supported links and strips optional sharing parameters", () => {
    expect(deckSource(mox)?.id).toBe("abc-DEF_234");
    expect(deckSource("archidekt.com/decks/2255195/")?.id).toBe("2255195");
    expect(deckSource(tapped + "?fmt=txt")?.id).toBe("red-deck-wins-203");
    expect(deckSource("https://www.example.org/decks/123")).toBeUndefined();
    expect(deckSource("https://archidekt.com/decks/not-a-number")).toBeUndefined();
    expect(deckSource("https://moxfield.com/users/player")).toBeUndefined();
  });
  it("offers a text export without contacting Moxfield until direct access is configured", async () => {
    vi.stubEnv("MOXFIELD_USER_AGENT", undefined);
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    const response = await importDeck(request(mox));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: expect.stringContaining("text export") });
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("takes just the playing boards from Moxfield and counts separate card printings", async () => {
    vi.stubEnv("MOXFIELD_USER_AGENT", "test-integration");
    const card = (quantity: number, name: string) => ({ quantity, card: { name } });
    const boards = {
      mainboard: { cards: { one: card(55, "Island"), two: card(5, "Island") } },
      sideboard: { cards: { three: card(4, "Counterspell") } },
      maybeboard: { cards: { four: card(4, "Brainstorm") } },
    };
    const fetcher = vi.fn(async () => Response.json({ boards }));
    vi.stubGlobal("fetch", fetcher);
    const response = await importDeck(request(mox));
    expect(response.status).toBe(200);
    expect(fetcher).toHaveBeenCalledWith(
      "https://api2.moxfield.com/v3/decks/all/abc-DEF_234",
      expect.objectContaining({
        redirect: "manual",
        headers: expect.objectContaining({ "User-Agent": "test-integration" }),
      }),
    );
    expect(await response.json()).toEqual({
      list: "Main deck\n55 Island\n5 Island\n\nSideboard\n4 Counterspell",
    });
  });
  it("rejects provider redirects without following them on Cloudflare Workers", async () => {
    const fetcher = vi.fn(async () => Response.redirect("https://example.org/login", 302));
    vi.stubGlobal("fetch", fetcher);
    for (const url of [arch, tapped]) {
      const response = await importDeck(request(url));
      expect(response.status).toBe(502);
      expect(fetcher).toHaveBeenLastCalledWith(
        expect.any(String),
        expect.objectContaining({ redirect: "manual" }),
      );
    }
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
  it("respects Archidekt sideboards, deleted cards, maybeboards and excluded categories", () => {
    const row = (quantity: number, name: string, ...categories: string[]) => ({
      quantity,
      categories,
      card: { oracleCard: { name } },
    });
    const rows = [
      row(60, "Mountain", "Land"),
      row(1, "Red Elemental Blast", "Sideboard", "Removal"),
      row(1, "Lightning Bolt", "Maybeboard"),
      row(2, "Incinerate", "Wishlist"),
      { ...row(1, "Shock"), deletedAt: "2026-01-01" },
    ];
    const list = importText(deckSource(arch)!, {
      cards: rows,
      categories: [
        { name: "Wishlist", includedInDeck: false },
        { name: "Sideboard", includedInDeck: false },
      ],
    });
    expect(list).toBe("Main deck\n60 Mountain\n\nSideboard\n1 Red Elemental Blast");
  });
  it("uses the TappedOut widget sections even if the sideboard appears first", () => {
    const board =
      '<h3>Sideboard</h3><ul><li class="tappedout-member">2x <span><a>Dragon&#x27;s Claw</a></span></li></ul><h3 class="group">Land (60)</h3><ul><li>60x <a>Mountain</a></li></ul>';
    const list = importText(deckSource(tapped)!, { board, cards: "60 Mountain||2 Dragon's Claw" });
    expect(parseDecklist(list).entries).toMatchObject([
      { quantity: 60, name: "Mountain", board: "main" },
      { quantity: 2, name: "Dragon's Claw", board: "side" },
    ]);
    expect(() => importText(deckSource(tapped)!, { board, cards: "80 Mountain" })).toThrow();
  });
  it("never treats an unsupported, incomplete, private or unavailable list as a valid deck", async () => {
    vi.stubEnv("MOXFIELD_USER_AGENT", "test-integration");
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ cards: [] }))
      .mockResolvedValueOnce(new Response("", { status: 403 }))
      .mockResolvedValueOnce(new Response("unavailable", { status: 429 }));
    vi.stubGlobal("fetch", fetcher);
    expect((await importDeck(request("unknown"))).status).toBe(400);
    expect(fetcher).not.toHaveBeenCalled();
    expect((await importDeck(request(arch))).status).toBe(502);
    const failed = await importDeck(request(mox));
    expect(failed.status).toBe(502);
    expect(await failed.json()).toEqual({ error: expect.stringContaining("Moxfield") });
    expect((await importDeck(request(tapped))).status).toBe(429);
  });
});
