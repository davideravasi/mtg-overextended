import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DeckWidget } from "./deck-widget";
import { cardImages } from "@/lib/card-images";
import { decks } from "@/lib/format-data";

afterEach(cleanup);

describe("deck selection", () => {
  it("shows the deck chosen by the URL and reports clicks so the route can update it", () => {
    const aluren = decks.find((item) => item.name === "Aluren");
    if (!aluren) throw new Error("Aluren deck missing");
    const picked: string[] = [];
    render(<DeckWidget deck={aluren} onSelect={(deck) => picked.push(deck.name)} />);
    expect(screen.getByRole("img", { name: "Aluren" })).toHaveAttribute("src", cardImages["Aluren"]);
    fireEvent.click(screen.getByRole("button", { name: /Eternal Garden/ }));
    expect(picked).toEqual(["Eternal Garden"]);
  });

  it("falls back to the first deck when the URL names no deck", () => {
    render(<DeckWidget />);
    expect(screen.getByRole("img", { name: "Arcbound Ravager" })).toBeTruthy();
  });
});

describe("deck cover", () => {
  it("keeps Manabond as Eternal Garden's cover when visual cards are hovered or focused", () => {
    render(<DeckWidget />);
    fireEvent.click(screen.getByRole("button", { name: /Eternal Garden/ }));
    const cover = screen.getByRole("img", { name: "Manabond" });
    const card = screen.getAllByRole("link", { name: "Exploration — view on Scryfall" }).at(-1);
    if (!card) throw new Error("Exploration card missing");
    fireEvent.mouseEnter(card);
    expect(cover).toHaveAttribute("src", cardImages["Manabond"]);
    fireEvent.focus(card);
    expect(cover).toHaveAttribute("alt", "Manabond");
  });

  it("uses Aluren as the Aluren deck's cover and keeps it while cards are hovered", () => {
    render(<DeckWidget />);
    fireEvent.click(screen.getByRole("button", { name: /Aluren/ }));
    const cover = screen.getByRole("img", { name: "Aluren" });
    expect(cover).toHaveAttribute("src", cardImages["Aluren"]);
    const card = screen.getAllByRole("link", { name: "Intuition — view on Scryfall" }).at(-1);
    if (!card) throw new Error("Intuition card missing");
    fireEvent.mouseEnter(card);
    fireEvent.focus(card);
    expect(cover).toHaveAttribute("src", cardImages["Aluren"]);
    expect(cover).toHaveAttribute("alt", "Aluren");
  });

  it("keeps Manabond as Eternal Garden's cover when main-deck and sideboard text links are hovered", () => {
    render(<DeckWidget />);
    fireEvent.click(screen.getByRole("button", { name: /Eternal Garden/ }));
    fireEvent.click(screen.getByRole("button", { name: /^List$/ }));
    const cover = screen.getByRole("img", { name: "Manabond" });
    for (const name of [/Exploration/, /Leyline of the Void/]) {
      const card = screen.getByRole("link", { name });
      fireEvent.mouseEnter(card);
      fireEvent.focus(card);
      expect(cover).toHaveAttribute("src", cardImages["Manabond"]);
      expect(cover).toHaveAttribute("alt", "Manabond");
    }
  });

  it("links the Aluren article on the word 'article' without showing the URL", () => {
    render(<DeckWidget />);
    fireEvent.click(screen.getByRole("button", { name: /Aluren/ }));
    const link = screen.getByRole("link", { name: "article" });
    expect(link).toHaveAttribute("href", "https://articles.starcitygames.com/articles/innovations-innovator-aluren-quite-possibly-the-most-powerful-deck-in-legacy/");
    expect(screen.getByText(/Imperial Recruiter is not legal in Overextended/)).toBeTruthy();
    expect(document.body.textContent).not.toContain("articles.starcitygames.com");
  });
});