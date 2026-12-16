import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DeckWidget } from "./deck-widget";
import { cardImages } from "@/lib/card-images";
import { formatDecklist } from "@/lib/deck-piles";
import { deckSlug, decks, findDeckBySlug } from "@/lib/format-data";
import { routeTree } from "@/routeTree.gen";

// Mount the real deck route in jsdom without the document shell and its external stylesheets.
vi.mock("@/routes/__root", async () => {
  const { createRootRoute } = await import("@tanstack/react-router");
  return { Route: createRootRoute() };
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("mobile visual decklist", () => {
  it("shows Brainstorm as a one-mana instant in the updated Landstill list", () => {
    vi.stubGlobal("innerWidth", 390);
    render(<DeckWidget deck={findDeckBySlug("landstill")!} />);

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Brainstorm" } });
    expect(screen.getByRole("heading", { name: "Instants 4" })).toBeVisible();
    expect(screen.getByRole("link", { name: "4 Brainstorm {U}" })).toBeVisible();
  });

  it("shows one row per card and searches both sections of the selected deck", () => {
    vi.stubGlobal("innerWidth", 390);
    const { rerender } = render(<DeckWidget deck={findDeckBySlug("welder-midrange")!} />);

    expect(screen.queryByRole("link", { name: /view on Scryfall/ })).toBeNull();
    expect(screen.getByRole("heading", { name: "Creatures 24" })).toBeVisible();
    expect(screen.getByRole("link", { name: "4 Birds of Paradise {G}" })).toBeVisible();

    const search = screen.getByRole("searchbox", { name: "Find in this deck" });
    fireEvent.change(search, { target: { value: "  WELDER " } });
    expect(screen.getByRole("heading", { name: "Creatures 4" })).toBeVisible();
    expect(screen.getByRole("link", { name: "4 Goblin Welder {R}" })).toBeVisible();
    expect(screen.queryByRole("region", { name: "Sideboard" })).toBeNull();

    fireEvent.change(search, { target: { value: "tormod’s" } });
    expect(screen.getByRole("heading", { name: "Sideboard 2" })).toBeVisible();
    expect(screen.queryByRole("region", { name: "Main deck" })).toBeNull();

    rerender(<DeckWidget deck={findDeckBySlug("aluren")!} />);
    expect(screen.getByRole("searchbox")).toHaveValue("");
  });
});

function openDeckPage(url: string) {
  const history = createMemoryHistory({ initialEntries: [url] });
  const router = createRouter({ routeTree, history, context: { queryClient: new QueryClient() } });
  render(<RouterProvider router={router} />);
  return history;
}

describe("deck navigation", () => {
  it("lists each deck once in its alphabetical category without a decklist below", async () => {
    openDeckPage("/decks");
    await screen.findByRole("heading", { name: "Example Decklists" });
    expect(screen.queryByRole("article")).toBeNull();
    const brews = [
      "Dragon Stompy",
      "Eternal Garden",
      "Landstill",
      "Merfolk",
      "Mirari's Wake",
      "Mono Black",
      "MUD",
      "Painter",
      "RUG Thresh",
      "Solitary",
      "Welder Midrange",
    ];
    const classics = decks.map((deck) => deck.name).filter((name) => !brews.includes(name));
    for (const [title, names] of [
      ["Extended Classics", classics],
      ["Overextended Brews", brews],
    ] as const) {
      const links = within(screen.getByRole("region", { name: title })).getAllByRole("link");
      expect(links).toHaveLength(names.length);
      links.forEach((link, index) => {
        const name = names[index]!;
        expect(link).toHaveTextContent(name);
        expect(link).toHaveAttribute("href", "/decks?deck=" + deckSlug(name));
      });
    }
  });

  it("opens a dedicated deck and switches decks without stacking history entries", async () => {
    const history = openDeckPage("/decks");
    fireEvent.click(await screen.findByRole("link", { name: /Aluren/ }));
    await screen.findByRole("heading", { level: 1, name: "Aluren" });
    expect(screen.queryByRole("heading", { name: "Example Decklists" })).toBeNull();
    expect(history.location.href).toBe("/decks?deck=aluren");
    const picker = screen.getByRole("combobox", { name: "Switch deck" });
    expect(picker).toHaveValue("aluren");
    expect(within(picker).getAllByRole("option")).toHaveLength(decks.length);
    expect(
      within(picker)
        .getAllByRole("group")
        .map((group) => group.getAttribute("label")),
    ).toEqual(["Extended Classics", "Overextended Brews"]);
    fireEvent.click(screen.getByRole("button", { name: "List" }));
    fireEvent.change(picker, { target: { value: "eternal-garden" } });
    await screen.findByRole("heading", { level: 1, name: "Eternal Garden" });
    expect(screen.getByRole("button", { name: "List" })).toHaveAttribute("aria-pressed", "true");
    expect(history.location.href).toBe("/decks?deck=eternal-garden");
    expect(history.length).toBe(2);
    fireEvent.click(screen.getByRole("link", { name: "Back to decks" }));
    await screen.findByRole("heading", { name: "Example Decklists" });
    expect(history.location.href).toBe("/decks");
    expect(history.canGoBack()).toBe(false);
  });

  it("copies the current deck and clears the copied message when switching", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    openDeckPage("/decks?deck=aluren");
    fireEvent.click(await screen.findByRole("button", { name: "Copy decklist" }));
    await screen.findByRole("button", { name: "Copied" });
    expect(writeText).toHaveBeenCalledWith(formatDecklist(findDeckBySlug("aluren")!));

    fireEvent.change(screen.getByRole("combobox", { name: "Switch deck" }), {
      target: { value: "painter" },
    });
    fireEvent.click(await screen.findByRole("button", { name: "Copy decklist" }));
    await screen.findByRole("button", { name: "Copied" });
    expect(writeText).toHaveBeenLastCalledWith(formatDecklist(findDeckBySlug("painter")!));
  });

  it.each([
    ["previous-level-blue", "xLevel Blue"],
    ["unknown-deck", decks[0]!.name],
  ])(
    "opens old or unknown links (%s) and provides a way back on direct visits",
    async (slug, name) => {
      openDeckPage("/decks?deck=" + slug);
      await screen.findByRole("heading", { level: 1, name });
      const back = screen.getByRole("link", { name: "Back to decks" });
      expect(back).toHaveAttribute("href", "/decks");
      fireEvent.click(back);
      await screen.findByRole("heading", { name: "Example Decklists" });
    },
  );
});

describe("deck cover", () => {
  it("keeps Manabond as Eternal Garden's cover when visual cards are hovered or focused", () => {
    render(<DeckWidget deck={findDeckBySlug("eternal-garden")!} />);
    const cover = screen.getByRole("img", { name: "Manabond" });
    const card = screen.getAllByRole("link", { name: "Exploration — view on Scryfall" }).at(-1);
    if (!card) throw new Error("Exploration card missing");
    fireEvent.mouseEnter(card);
    expect(cover).toHaveAttribute("src", cardImages["Manabond"]);
    fireEvent.focus(card);
    expect(cover).toHaveAttribute("alt", "Manabond");
  });

  it("uses Aluren as the Aluren deck's cover and keeps it while cards are hovered", () => {
    render(<DeckWidget deck={findDeckBySlug("aluren")!} />);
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
    render(<DeckWidget deck={findDeckBySlug("eternal-garden")!} />);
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
    render(<DeckWidget deck={findDeckBySlug("aluren")!} />);
    const link = screen.getByRole("link", { name: "article" });
    expect(link).toHaveAttribute(
      "href",
      "https://articles.starcitygames.com/articles/innovations-innovator-aluren-quite-possibly-the-most-powerful-deck-in-legacy/",
    );
    expect(screen.getByText(/Imperial Recruiter is not legal in Overextended/)).toBeTruthy();
    expect(document.body.textContent).not.toContain("articles.starcitygames.com");
  });
});
