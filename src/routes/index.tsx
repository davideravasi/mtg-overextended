import { DeckCover } from "@/components/deck-cover";
import { DeckGroups } from "@/components/deck-groups";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cardImages, cardLink } from "@/lib/card-images";
import { bannedCards, deckSlug, legalSets } from "@/lib/format-data";
import { discordInviteUrl, siteOrigin, socialCoverMeta } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overextended — An Extended Pre-Modern MTG Format" },
      { name: "description", content: "Overextended is an unofficial Magic: The Gathering format using cards from Tempest through Eventide. Rules, legal sets, banlist and decklists." },
      { property: "og:title", content: "Overextended — An Extended Pre-Modern MTG Format" },
      { property: "og:description", content: "Cards from Tempest through Eventide. Rules, legal sets, banlist and decklists." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteOrigin}/` },
      ...socialCoverMeta,
    ],
    links: [{ rel: "canonical", href: `${siteOrigin}/` }],
  }),
  component: Index,
});

const img = (name: string) => cardImages[name] ?? "";

const ext = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section id="top" className="relative overflow-hidden border-b border-border bg-background">
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <defs>
            <filter id="cover-warm-light" colorInterpolationFilters="sRGB">
              {/* Blend in cream where red is high and blue is low, sparing dark ink and foliage. */}
              <feColorMatrix
                values="0 0 0 0 1
                        0 0 0 0 0.97
                        0 0 0 0 0.85
                        0.58 0 -0.19 0 -0.30"
              />
              <feComposite in2="SourceGraphic" operator="atop" />
            </filter>
          </defs>
        </svg>
        <div className="mx-auto max-w-6xl px-5 pt-6 pb-14 sm:pb-16">
          <p className="mb-3 text-xs tracking-[0.4em] text-muted-foreground md:mb-0">TEMPEST · 1997 — EVENTIDE · 2008</p>
          <div className="home-cover grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-8 lg:gap-12">
            <h1 className="home-title min-w-0 max-w-xl md:order-2">
              <img
                src="/artwork/overextended-title-golden-clouds.png"
                alt="Overextended"
                width={1184}
                height={1008}
                fetchPriority="high"
                className="block h-auto w-full"
              />
              <span className="home-title-cloud" aria-hidden="true" />
            </h1>
            <p className="min-w-0 max-w-2xl text-xl text-muted-foreground md:order-1 md:pb-12">
              An unofficial Magic: The Gathering format recreating the feeling of the classic Extended era — ten years of cards, one table.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 md:mt-14">
            <Button asChild size="lg"><a href="#banlist">View banlist</a></Button>
            <Button asChild size="lg" variant="outline"><Link to="/decks">Example decks</Link></Button>
          </div>
          <picture>
            <source
              media="(max-width: 639px)"
              srcSet="/artwork/overextended-artwork-mosaic-mobile-orange.webp"
              width={1200}
              height={1320}
            />
            <img
              src="/artwork/overextended-artwork-mosaic-orange.webp"
              alt="Artwork mosaic from the first printings of Isochron Scepter, Psychatog, Aluren, Life from the Loam, Enduring Ideal, Gifts Ungiven, Death Cloud, Loxodon Hierarch, and Keldon Marauders"
              width={2560}
              height={960}
              fetchPriority="high"
              className="mt-12 block w-full rounded-sm border border-border shadow-card"
            />
          </picture>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5">
        <section id="format" className="grid gap-12 py-16 md:grid-cols-[1fr_320px]">
          <div className="space-y-10 text-lg leading-relaxed">
            <Block title="What is Overextended?">
              <p>Overextended is an unofficial Magic: The Gathering format, created in 2026, that uses cards from <em>Tempest</em> through <em>Eventide</em>, free from the vast majority of cards on the <a className={ext} href="https://scryfall.com/search?q=is%3Areserved" target="_blank" rel="noreferrer">reserved list</a>. It covers the game up to the Lorwyn block to recreate the feeling of the core Extended blocks of the decade 1997–2008.</p>
              <p>The format doesn't have:</p>
              <ul className="list-none space-y-2">
                <Rule>Swords to Plowshares</Rule>
                <Rule>Path to Exile</Rule>
                <Rule>Lightning Bolt</Rule>
                <Rule>Hydroblast/Pyroblast — Blue/Red Elemental Blast</Rule>
              </ul>
              <p>That is the format's unique selling point: without these staples, games play out very differently from any other card pool.</p>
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
          <aside className="h-fit space-y-6 border-l-2 border-action pl-6">
            <h3 className="font-display text-sm tracking-widest text-primary">AT A GLANCE</h3>
            <Stat k="Card pool" v="Tempest → Eventide" />
            <Stat k="Deck size" v="60 + 15 sideboard" />
            <Stat k="Banned cards" v={String(bannedCards.length)} />
            <Stat k="Rules" v="Current Standard rules" />
            <div className="border-t border-border pt-5 text-base">
              <p className="mb-3 text-muted-foreground">Looking for opponents? Join the community.</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a href={discordInviteUrl} target="_blank" rel="noreferrer" className={ext}>
                  Join Discord →
                </a>
                <a
                  href="https://www.facebook.com/davide.ravasi.180/"
                  target="_blank"
                  rel="noreferrer"
                  className={ext}
                >
                  Facebook group →
                </a>
              </div>
            </div>
          </aside>
        </section>

        <section id="sets" className="border-t border-border py-16">
          <SectionTitle kicker="The card pool" title="Legal Sets" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {legalSets.map((b) => (
              <div key={b.block} className="rounded-sm border border-border bg-card p-5">
                <h3 className="mb-2 font-display text-sm tracking-widest text-primary">{b.block.toUpperCase()}</h3>
                <ul className="space-y-2 text-base">
                  {b.sets.map((s) => (
                    <li key={s.scryfallCode ?? s.code}>
                      <a
                        href={`https://scryfall.com/sets/${s.scryfallCode ?? s.code}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-sm underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        <span className="set-icon h-6 w-6 shrink-0" style={{ maskImage: `url(https://svgs.scryfall.io/sets/${s.code}.svg)` }} aria-hidden="true" />
                        <span className="min-w-0">{s.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="banlist" className="border-t border-border py-16">
          <SectionTitle kicker={`${bannedCards.length} cards`} title="Banned Cards" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {bannedCards.map((c) => (
              <a key={c} href={cardLink(c)} target="_blank" rel="noreferrer" className="group block">
                <div className="aspect-[488/680] overflow-hidden rounded-[4.5%] bg-muted shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:rotate-1">
                  <img src={img(c)} alt={c} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-2 text-center text-sm text-muted-foreground group-hover:text-primary">{c}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="decks" className="border-t border-border py-16">
          <SectionTitle kicker="Get inspired" title="Example Decklists" />
          <DeckGroups heading="h3" gridClassName="gap-5 md:grid-cols-3">
            {(deck) => (
              <Link
                key={deck.name}
                to="/decks"
                search={{ deck: deckSlug(deck.name) }}
                className="deck-tile group flex items-center gap-5 rounded-sm border border-border bg-card p-5 transition-colors hover:border-primary/60 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <DeckCover deck={deck} loading="lazy" tile />
                <div className="min-w-0">
                  <p className="text-xs tracking-widest text-muted-foreground">{deck.archetype.toUpperCase()} · {deck.colors}</p>
                  <h4 className="font-display text-xl text-primary">{deck.name}</h4>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
              </Link>
            )}
          </DeckGroups>
          <Button asChild size="lg" className="mt-8"><Link to="/decks">
            Browse the decklists <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link></Button>
        </section>
      </main>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-display text-2xl text-foreground">{title}</h2>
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
    <div className="mb-8">
      <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground">{kicker.toUpperCase()}</p>
      <h2 className="font-display text-3xl text-foreground sm:text-4xl">{title}</h2>
    </div>
  );
}
