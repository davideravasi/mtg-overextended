import { cardImages } from "@/lib/card-images";
import type { Deck } from "@/lib/format-data";

export function DeckCover({ deck, className, loading }: {
  deck: Deck;
  className: string;
  loading?: "lazy";
}) {
  const cover = deck.cover ?? deck.main[0]?.[1] ?? "";
  if (!deck.coverOverlay) {
    return <img src={cardImages[cover]} alt={cover} className={className} loading={loading} />;
  }

  return (
    <span data-layout={deck.coverLayout}
      style={deck.coverLayout === "lower-left" ? { backgroundImage: `url(${cardImages[cover].replace("/normal/", "/art_crop/")})` } : undefined}
      role="img" aria-label={`${cover} and ${deck.coverOverlay}`} className={`deck-cover-blend ${className}`}>
      {[cover, deck.coverOverlay].map((name) => (
        <img key={name} src={cardImages[name].replace("/normal/", "/art_crop/")} alt="" loading={loading} />
      ))}
    </span>
  );
}
