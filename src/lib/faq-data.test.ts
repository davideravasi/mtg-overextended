import { describe, expect, it } from "vitest";
import { faqSections, historicalExtendedBans } from "@/lib/faq-data";
import { bannedCards } from "@/lib/format-data";

describe("FAQ banlist claims", () => {
  it("lists only cards that are on the Overextended banlist as historical Extended bans", () => {
    expect(historicalExtendedBans).toHaveLength(24);
    expect(historicalExtendedBans.filter((card) => !bannedCards.includes(card))).toEqual([]);
  });

  it("explains the Parallax Tide ban right before the metagame question", () => {
    const questions = faqSections.find((section) => section.id === "banlist")?.questions.map((item) => item.question) ?? [];
    const tide = questions.indexOf("Why is Parallax Tide banned?");
    expect(tide).toBeGreaterThanOrEqual(0);
    expect(questions[tide + 1]).toBe("Is the metagame already established?");
  });
});
