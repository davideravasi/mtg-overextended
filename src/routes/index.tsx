import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cardImages } from "@/lib/card-images";
import { bannedCards, decks, legalSets } from "@/lib/format-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overextended — An Extended Pre-Modern MTG Format" },
      { name: "description", content: "Overextended is an unofficial Magic: The Gathering format using cards from Tempest through Eventide. Rules, legal sets, banlist and decklists." },
      { property: "og:title", content: "Overextended — An Extended Pre-Modern MTG Format" },
      { property: "og:description", content: "Cards from Tempest through Eventide. Rules, legal sets, banlist and decklists." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const img = (name: string) => cardImages[name] ?? "";
const link = (name: string) => `https://scryfall.com/search?q=${encodeURIComponent(`!"${name}"`)}`;

const ext = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-display text-lg tracking-widest text-primary">OVEREXTENDED</a>
          <div className="flex gap-4 text-sm sm:gap-7">
            <a href="#format" className="hover:text-primary">Format</a>
            <a href="#sets" className="hover:text-primary">Legal sets</a>
            <a href="#banlist" className="hover:text-primary">Banlist</a>
            <a href="#decks" className="hover:text-primary">Decks</a>
          </div>
        </nav>
      </header>

      <section id="top" className="hero-bg relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:py-32">
          <p className="mb-5 text-xs tracking-[0.4em] text-muted-foreground">TEMPEST · 1997 — EVENTIDE · 2008</p>
          <h1 className="font-display text-5xl text-gold sm:text-7xl md:text-8xl">Overextended</h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl italic text-muted-foreground">
            An unofficial Magic: The Gathering format recreating the feeling of the classic Extended era — ten years of cards, one table.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#banlist" className="rounded-sm bg-primary px-6 py-3 font-display text-sm tracking-widest text-primary-foreground hover:opacity-90">VIEW BANLIST</a>
            <a href="#decks" className="rounded-sm border border-primary/50 px-6 py-3 font-display text-sm tracking-widest text-primary hover:bg-primary/10">EXAMPLE DECKS</a>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5">
        <section id="format" className="grid gap-12 py-20 md:grid-cols-[1fr_320px]">
          <div className="space-y-10 text-lg leading-relaxed">
            <Block title="What is Overextended?">
              <p>Overextended is an unofficial Magic: The Gathering format, created in 2026, that uses cards from <em>Tempest</em> through <em>Eventide</em>, free from the vast majority of cards on the <a className={ext} href="https://scryfall.com/search?q=is%3Areserved" target="_blank" rel="noreferrer">reserved list</a>. It covers the game up to the Lorwyn block to recreate the feeling of the core Extended blocks of the decade 1997–2008.</p>
              <p>Judge Gift Cards 2005 are also included to bring <strong>Regrowth</strong> and <strong>Mishra's Factory</strong> into the format — Regrowth in particular sees almost zero play anywhere else.</p>
              <p>The format has some unique constraints: no Swords to Plowshares or Path to Exile, and no Hydroblast/Pyroblast or Blue/Red Elemental Blast.</p>
            </Block>
            <Block title="Design philosophy">
              <p>A format with a similar card pool already exists — formerly named <a className={ext} href="https://classiclegacymtg.com/" target="_blank" rel="noreferrer">Classic Legacy</a> — but Overextended follows the design philosophy behind <a className={ext} href="https://premodernmagic.com/" target="_blank" rel="noreferrer">Premodern</a>.</p>
              <p>In practice: besides excluding the earliest sets (Alpha through Weatherlight), several iconic Legacy staples are banned due to the lack of efficient answers and Force of Will. This keeps a distinct identity and encourages interactive games. Because this card pool never existed, the banlist is ad-hoc and will be monitored over time.</p>
            </Block>
            <Block title="Rules">
              <ul className="list-none space-y-3">
                <Rule>Only cards from the legal sets below. All reprints of those cards are legal, though first prints are preferred. Gold-bordered (WCD) and CE/IE cards are allowed.</Rule>
                <Rule>Modern Magic rules, as Wizards of the Coast applies them in Standard, so the format can be played online.</Rule>
                <Rule>The banlist is inspired by the historic Extended lists from <a className={ext} href="https://hudecekpetr.cz/other/rulebooks/mtr-2005-09-20.pdf" target="_blank" rel="noreferrer">2005</a> and <a className={ext} href="https://hudecekpetr.cz/other/rulebooks/mtr-2008-08-07.pdf" target="_blank" rel="noreferrer">2008</a> — not a 1:1 replica, since the format merges two eras.</Rule>
              </ul>
            </Block>
          </div>
          <aside className="h-fit space-y-6 rounded-sm border border-border bg-card p-6">
            <h3 className="font-display text-sm tracking-widest text-primary">AT A GLANCE</h3>
            <Stat k="Card pool" v="Tempest → Eventide" />
            <Stat k="Deck size" v="60 + 15 sideboard" />
            <Stat k="Banned cards" v={String(bannedCards.length)} />
            <Stat k="Rules" v="Current Standard rules" />
            <div className="border-t border-border pt-5 text-base">
              <p className="mb-3 text-muted-foreground">Looking for opponents? Join the community.</p>
              <a href="https://www.facebook.com/davide.ravasi.180/" target="_blank" rel="noreferrer" className={ext}>Facebook group →</a>
            </div>
          </aside>
        </section>

        <section id="sets" className="border-t border-border py-20">
          <SectionTitle kicker="The card pool" title="Legal Sets" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {legalSets.map((b) => (
              <div key={b.block} className="rounded-sm border border-border bg-card p-5">
                <h3 className="mb-2 font-display text-sm tracking-widest text-primary">{b.block.toUpperCase()}</h3>
                <ul className="space-y-2 text-base">
                  {b.sets.map((s) => (
                    <li key={s.code} className="flex items-center gap-3">
                      <span className="set-icon h-6 w-6 shrink-0" style={{ maskImage: `url(https://svgs.scryfall.io/sets/${s.code}.svg)` }} aria-hidden="true" />
                      <span className="min-w-0">{s.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="banlist" className="border-t border-border py-20">
          <SectionTitle kicker={`${bannedCards.length} cards`} title="Banned Cards" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {bannedCards.map((c) => (
              <a key={c} href={link(c)} target="_blank" rel="noreferrer" className="group block">
                <div className="aspect-[488/680] overflow-hidden rounded-[4.5%] bg-muted shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:rotate-1">
                  <img src={img(c)} alt={c} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-2 text-center text-sm text-muted-foreground group-hover:text-primary">{c}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="decks" className="border-t border-border py-20">
          <SectionTitle kicker="Get inspired" title="Example Decklists" />
          <p className="-mt-6 mb-10 max-w-3xl text-lg text-muted-foreground">
            For more ideas, browse the historic Extended metagames on MTGTop8: <a className={ext} href="https://mtgtop8.com/format?f=EX&meta=7&a=" target="_blank" rel="noreferrer">Tempest to Kamigawa</a> and <a className={ext} href="https://mtgtop8.com/format?f=EX&meta=23&a=" target="_blank" rel="noreferrer">Invasion to Lorwyn</a>.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">{decks.map((d) => <DeckCard key={d.name} deck={d} />)}</div>
        </section>
      </main>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        Overextended is an unofficial fan format, not affiliated with Wizards of the Coast. Card images via Scryfall.
      </footer>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-display text-2xl text-primary">{title}</h2>
      <div className="space-y-4 text-foreground/90">{children}</div>
    </div>
  );
}
function Rule({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-3"><span className="mt-1 text-primary">◆</span><span>{children}</span></li>;
}
function Stat({ k, v }: { k: string; v: string }) {
  return <div><p className="text-xs tracking-widest text-muted-foreground">{k.toUpperCase()}</p><p className="font-display text-lg">{v}</p></div>;
}
function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground">{kicker.toUpperCase()}</p>
      <h2 className="font-display text-4xl text-gold sm:text-5xl">{title}</h2>
    </div>
  );
}

function DeckCard({ deck }: { deck: Deck }) {
  const [hover, setHover] = useState(deck.main[0]?.[1] ?? "");
  const total = (l: [number, string][]) => l.reduce((a, [n]) => a + n, 0);
  return (
    <article className="flex flex-col rounded-sm border border-border bg-card">
      <div className="flex items-center gap-4 border-b border-border p-5">
        <img src={img(hover)} alt={hover} loading="lazy" className="w-20 shrink-0 rounded-[4.5%] shadow-card" />
        <div className="min-w-0">
          <p className="text-xs tracking-widest text-muted-foreground">{deck.archetype.toUpperCase()} · {deck.colors}</p>
          <h3 className="font-display text-2xl text-primary">{deck.name}</h3>
        </div>
      </div>
      <div className="grid gap-5 p-5 text-sm">
        {([["Main deck", deck.main], ["Sideboard", deck.side]] as const).map(([label, list]) => (
          <div key={label}>
            <p className="mb-2 text-xs tracking-widest text-muted-foreground">{label.toUpperCase()} ({total(list)})</p>
            <ul className="space-y-0.5">
              {list.map(([n, c]) => (
                <li key={c} onMouseEnter={() => setHover(c)}>
                  <a href={link(c)} target="_blank" rel="noreferrer" className="hover:text-primary"><span className="inline-block w-6 text-muted-foreground">{n}</span>{c}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
