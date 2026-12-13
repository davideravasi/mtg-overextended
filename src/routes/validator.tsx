import { useMemo, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CircleCheck,
  CircleAlert,
  ClipboardList,
  Link2,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCardLibrary } from "@/hooks/use-card-library";
import { deckSource, type DeckSource } from "@/lib/deck-source";
import {
  buildCardIndex,
  validateDecklist,
  maxDeckLength,
  minimumMain,
  maximumSide,
  type Validation,
} from "@/lib/deck-validator";
import { formatDecklist } from "@/lib/deck-piles";
import { findDeckBySlug } from "@/lib/format-data";
import { siteOrigin, socialCoverUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const title = "Decklist Validator — Overextended MTG";
const example = findDeckBySlug("faeries");
const description =
  "Check your Magic deck against the Overextended card pool, banlist, deck size and copy limits. Paste a decklist or import a public deck link.";

export const Route = createFileRoute("/validator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: siteOrigin + "/validator" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: socialCoverUrl },
      { name: "twitter:image", content: socialCoverUrl },
    ],
    links: [{ rel: "canonical", href: siteOrigin + "/validator" }],
  }),
  component: DecklistValidator,
});

const linkStyle =
  "cursor-pointer text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
const placeholder =
  "Main deck\n4 Counterspell\n4 Spellstutter Sprite\n6 Island\n…\n\nSideboard\n2 Annul\n…";
const invalidUrl = "Enter a public deck URL from Moxfield, TappedOut or Archidekt.";

function RuleLinks() {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      Check the{" "}
      <Link className={linkStyle} to="/cards">
        Card Library
      </Link>{" "}
      or review the{" "}
      <Link className={linkStyle} to="/" hash="banlist">
        banlist
      </Link>
      .
    </p>
  );
}

function Rules() {
  return (
    <aside className="rounded-lg border border-border bg-card p-5 sm:p-6">
      <h2 className="font-display text-2xl">Deck requirements</h2>
      <dl className="my-4 divide-y divide-border border-y border-border">
        {[
          [minimumMain + "+", "Cards in the main deck"],
          ["0–" + maximumSide, "Cards in the sideboard"],
          ["4×", "Maximum copies of a card across both"],
        ].map(([amount, label]) => (
          <div key={label} className="flex items-center gap-4 py-4">
            <dt className="flex-1">{label}</dt>
            <dd className="order-first w-16 shrink-0 text-center font-display text-2xl font-bold text-primary">
              {amount}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mb-3 text-sm leading-relaxed">
        Basic lands and Relentless Rats have no copy limit. Any printing of a legal card is allowed.
      </p>
      <RuleLinks />
    </aside>
  );
}

function Verdict({ result }: { result: Validation }) {
  const { main, side, issues, legal } = result;
  const Icon = legal ? CircleCheck : CircleAlert;
  return (
    <section
      aria-label="Validation results"
      className="overflow-hidden rounded-lg border border-border"
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b border-border p-5",
          legal ? "bg-accent" : "bg-destructive/5",
        )}
      >
        <Icon
          aria-hidden
          className={cn("size-7 shrink-0", legal ? "text-primary" : "text-destructive")}
        />
        <h2 className="font-display text-2xl leading-tight">
          {legal ? "Legal in Overextended" : "Not legal as entered"}
        </h2>
      </div>
      <div className="space-y-5 p-5 sm:p-6">
        <dl className="grid grid-cols-2 divide-x divide-border border-b border-border pb-4">
          <div>
            <dt className="text-sm text-muted-foreground">Main deck</dt>
            <dd className={cn("mt-1 text-2xl font-bold", main < minimumMain && "text-destructive")}>
              {main} <span className="text-xs font-normal text-muted-foreground">/ 60 min</span>
            </dd>
          </div>
          <div className="pl-4">
            <dt className="text-sm text-muted-foreground">Sideboard</dt>
            <dd className={cn("mt-1 text-2xl font-bold", side > maximumSide && "text-destructive")}>
              {side} <span className="text-xs font-normal text-muted-foreground">/ 15 max</span>
            </dd>
          </div>
        </dl>
        {legal ? (
          <p>All {main + side} cards are legal. The deck meets the size and copy limits.</p>
        ) : (
          <div>
            <h3 className="mb-1 font-bold">
              {issues.length} {issues.length === 1 ? "issue" : "issues"} to fix
            </h3>
            <ul className="divide-y divide-border">
              {issues.map((problem, i) => (
                <li className="py-3 wrap-anywhere" key={i}>
                  <p className="font-bold">{problem.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {problem.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {result.inferredSide ? (
          <p className="text-sm text-muted-foreground">
            The second block after the blank line was counted as the sideboard. Add a “Sideboard”
            heading to mark it explicitly.
          </p>
        ) : (
          side === 0 &&
          main > 60 && (
            <p className="text-sm text-muted-foreground">
              All cards were counted in the main deck. Add “Sideboard” above your sideboard cards to
              separate them.
            </p>
          )
        )}
        <RuleLinks />
      </div>
    </section>
  );
}

function DecklistValidator() {
  const { data: library, isError, refetch } = useCardLibrary();
  const index = useMemo(() => library && buildCardIndex(library), [library]);
  const [mode, setMode] = useState<"paste" | "link">("paste");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [source, setSource] = useState<DeckSource>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Validation>();
  const output = useRef<HTMLDivElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const isPaste = mode === "paste";

  function changeMode(next: "paste" | "link") {
    setMode(next);
    setError("");
    setResult(undefined);
  }
  function showResult(list: string) {
    if (!index) return;
    setResult(validateDecklist(list, index));
    requestAnimationFrame(() => {
      if (output.current && window.matchMedia("(max-width: 1023px)").matches)
        output.current.scrollIntoView({ block: "start" });
    });
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!index || busy) return;
    setError("");
    setResult(undefined);
    const pastedLink = isPaste && (deckSource(text) || /^https?:\/\/\S+$/i.test(text.trim()));
    if (isPaste && !pastedLink) {
      if (!text.trim()) {
        setError("Paste a decklist first.");
        return;
      }
      if (text.length > maxDeckLength) {
        setError("This list is too long. Use fewer than 50,000 characters.");
        return;
      }
      showResult(text);
      return;
    }
    if (pastedLink) {
      setUrl(text.trim());
      setText("");
      setMode("link");
    }
    const deck = deckSource(pastedLink ? text : url);
    if (!deck) {
      setError(invalidUrl);
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/deck-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(deck.url),
        signal: AbortSignal.timeout(18000),
      });
      const payload = (await response.json()) as { list?: string; error?: string };
      if (!response.ok || !payload.list) {
        setError(payload.error ?? "Couldn’t load the deck. Check the link or paste the list.");
        return;
      }
      setText(payload.list);
      setSource(deck);
      setMode("paste");
      showResult(payload.list);
    } catch {
      setError("Couldn’t reach the deck importer. Try again or paste the exported list.");
    } finally {
      setBusy(false);
    }
  }
  const link = deckSource(url);
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-6 text-foreground sm:px-5 sm:py-12">
      <Link
        to="/"
        className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary sm:mb-8"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to the format
      </Link>
      <h1 className="font-display text-3xl sm:text-5xl">Decklist Validator</h1>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        Paste a decklist or import a public deck to check if it’s legal in Overextended.
      </p>
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
        <form
          className="min-w-0 space-y-4 rounded-lg border border-border p-3 sm:p-5"
          onSubmit={submit}
        >
          <div role="group" aria-label="Deck source" className="flex rounded-md bg-muted p-1">
            {(
              [
                ["paste", "Paste list", ClipboardList],
                ["link", "Deck URL", Link2],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                type="button"
                disabled={busy}
                key={key}
                aria-pressed={mode === key}
                onClick={() => {
                  if (mode !== key) changeMode(key);
                }}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm py-2 text-sm text-muted-foreground aria-pressed:bg-background aria-pressed:font-bold aria-pressed:text-foreground aria-pressed:shadow-sm"
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            ))}
          </div>
          {isPaste ? (
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label htmlFor="decklist" className="font-bold">
                  Decklist
                </label>
                {text ? (
                  <button
                    type="button"
                    className={cn(linkStyle, "text-sm")}
                    onClick={() => {
                      setText("");
                      setSource(undefined);
                      setError("");
                      setResult(undefined);
                      editor.current?.focus();
                    }}
                  >
                    Clear
                  </button>
                ) : (
                  example && (
                    <button
                      type="button"
                      className={cn(linkStyle, "text-sm")}
                      onClick={() => {
                        setText(formatDecklist(example));
                        setError("");
                        editor.current?.focus();
                      }}
                    >
                      Load example
                    </button>
                  )
                )}
              </div>
              <Textarea
                id="decklist"
                ref={editor}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                value={text}
                placeholder={placeholder}
                aria-describedby="deck-guide"
                className="h-64 resize-y bg-card py-3 leading-relaxed shadow-none sm:h-72"
                onChange={(event) => {
                  const value = event.target.value;
                  setResult(undefined);
                  setSource(undefined);
                  setError("");
                  setText(value);
                }}
              />
              <p id="deck-guide" className="mt-2 text-sm leading-snug text-muted-foreground">
                Use one card per line, like “4 Counterspell”. Put “Sideboard” above the sideboard
                cards.
              </p>
              {source && (
                <p className="mt-2 text-sm">
                  Imported from{" "}
                  <a target="_blank" rel="noreferrer" className={linkStyle} href={source.url}>
                    {source.provider} <ArrowUpRight aria-hidden className="inline size-3.5" />
                  </a>
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor="deck-url" className="block font-bold">
                Public deck URL
              </label>
              <Input
                id="deck-url"
                type="text"
                inputMode="url"
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
                className="h-11 bg-card shadow-none"
                value={url}
                placeholder="https://…"
                disabled={busy}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError("");
                }}
              />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Use a public Archidekt or TappedOut deck link. For Moxfield, paste a text export if
                direct imports are unavailable.
              </p>
              {text && (
                <p className="text-sm text-muted-foreground">
                  A successful import will replace the list in the editor.
                </p>
              )}
            </div>
          )}
          {error && (
            <div
              role="alert"
              className="space-y-2 rounded-md border border-destructive/20 bg-destructive/5 p-3 text-sm"
            >
              <p>{error}</p>
              {!isPaste && link && (
                <>
                  <p>
                    Open the deck, export it as plain text, then paste the main deck and sideboard
                    here.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a className={linkStyle} href={link.url} target="_blank" rel="noreferrer">
                      Open deck <ArrowUpRight className="inline size-3.5" aria-hidden />
                    </a>
                    <button
                      className={linkStyle}
                      type="button"
                      onClick={() => {
                        changeMode("paste");
                        requestAnimationFrame(() => editor.current?.focus());
                      }}
                    >
                      Paste export
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
          {isError ? (
            <div role="alert" className="text-sm">
              The card pool couldn’t load.{" "}
              <button className={linkStyle} type="button" onClick={() => void refetch()}>
                Try again
              </button>
            </div>
          ) : (
            <Button
              size="lg"
              type="submit"
              className="w-full font-bold shadow-none sm:w-auto"
              disabled={!index || busy}
            >
              {(busy || !index) && <LoaderCircle className="animate-spin" aria-hidden />}
              {!index
                ? "Loading card pool…"
                : busy
                  ? "Importing deck…"
                  : isPaste
                    ? "Validate decklist"
                    : "Import and validate"}
            </Button>
          )}
        </form>
        <div ref={output} className="min-w-0" aria-live="polite">
          {result ? <Verdict result={result} /> : <Rules />}
        </div>
      </div>
    </main>
  );
}
