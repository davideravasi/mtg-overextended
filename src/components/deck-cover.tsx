import { cardImages } from "@/lib/card-images";
import type { Deck } from "@/lib/format-data";

export function DeckCover({ deck, className, loading, tile = false }: {
  deck: Deck;
  className?: string;
  loading?: "lazy";
  tile?: boolean;
}) {
  const name = deck.cover ?? deck.main[0]?.[1] ?? "";
  const src = cardImages[name];
  if (!src) return null;
  return <img src={tile ? src.replace("/normal/", "/art_crop/") : src}
    alt={tile ? "" : name} className={tile ? "deck-tile-art" : className} loading={loading} />;
}
