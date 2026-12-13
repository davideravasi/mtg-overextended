import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cardLink, printingImage } from "@/lib/card-images";
import { setLabels, type CardFace, type SearchResult } from "@/lib/card-library";
import { cn } from "@/lib/utils";

function Symbols({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\{[0-9WUBRGXCTQS/]+\})/g)
        .map((part, i) =>
          part.startsWith("{") && part.endsWith("}") ? (
            <img
              key={i}
              alt={part}
              className="mx-px inline-block size-[1em] align-[-.12em]"
              src={
                "https://svgs.scryfall.io/card-symbols/" +
                part.slice(1, -1).replaceAll("/", "") +
                ".svg"
              }
            />
          ) : (
            part
          ),
        )}
    </>
  );
}

function Rules({ face, multiple }: { face: CardFace; multiple: boolean }) {
  return (
    <div className="space-y-2 border-b border-border pb-3">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        {multiple && <h3 className="font-bold">{face.name}</h3>}
        <span className="text-sm text-muted-foreground">{face.type}</span>
        {face.cost && (
          <span className="shrink-0">
            <Symbols text={face.cost} />
          </span>
        )}
      </div>
      {face.text && (
        <p className="whitespace-pre-line leading-snug">
          <Symbols text={face.text} />
        </p>
      )}
      {face.power && (
        <p className="text-right font-bold">
          {face.power}/{face.toughness}
        </p>
      )}
      {face.loyalty && <p className="text-right font-bold">Loyalty {face.loyalty}</p>}
    </div>
  );
}

type CardProps = { card: SearchResult; setNames: Record<string, string> };

function CardInfo({ card, setNames }: CardProps) {
  const { printing } = card;
  const printings = Array.from(setLabels).filter(([code]) => card.sets[code]);
  return (
    <>
      <div className="min-w-0 text-center">
        <img
          className="mx-auto aspect-[488/680] w-48 rounded-[4.5%] bg-muted shadow-card sm:w-full"
          src={printingImage(printing.id)}
          alt={card.name}
        />
        <p className="mt-4 text-sm text-muted-foreground">
          {setNames[printing.set]} ({printing.date.slice(0, 4)}) · #{printing.number} ·{" "}
          {printing.rarity}
        </p>
        <a
          className="mt-2 inline-flex items-center gap-1 text-sm text-primary underline underline-offset-4"
          href={cardLink(card.name, printing.id)}
          target="_blank"
          rel="noreferrer"
        >
          View on Scryfall <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
      <div className="min-w-0 space-y-3">
        <DialogTitle className="pr-5 font-display text-2xl leading-tight">{card.name}</DialogTitle>
        {(card.faces ?? [card]).map((face) => (
          <Rules face={face} key={face.name} multiple={!!card.faces} />
        ))}
        <p className="text-sm">
          Mana value {card.mv}
          {card.reserved && " · Reserved List"}
        </p>
        <div className="text-sm">
          <h3 className="mb-1 font-bold">
            {printings.length === 1
              ? "Set that makes this card legal"
              : "Sets that make this card legal"}
          </h3>
          <ul className="text-muted-foreground">
            {printings.map(([code, name]) => (
              <li key={code} className="flex items-baseline justify-between gap-2">
                {name} <span>{card.sets[code]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2">You can play any printing of this card.</p>
        </div>
      </div>
    </>
  );
}

export function CardResult({ card, setNames, list }: CardProps & { list: boolean }) {
  const image = printingImage(card.printing.id);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={"View " + card.name}
          className={cn(
            "group w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            list
              ? "flex items-center gap-3 rounded-md bg-card p-2 text-sm hover:bg-accent sm:gap-4 sm:pr-4 sm:text-base"
              : "rounded-[4.5%]",
          )}
        >
          {list ? (
            <>
              <img
                src={image.replace("/normal/", "/art_crop/")}
                alt=""
                loading="lazy"
                className="h-10 w-14 shrink-0 rounded-sm bg-muted object-cover sm:h-12 sm:w-20"
              />
              <span className="flex flex-1 flex-col sm:flex-row sm:items-center sm:gap-4">
                <span className="font-bold sm:flex-1">{card.name}</span>
                <span className="text-xs text-muted-foreground sm:flex-1 sm:text-sm">
                  {card.type}
                </span>
              </span>
              <span className="max-w-1/3 text-right sm:w-48">
                <Symbols text={card.cost} />
              </span>
            </>
          ) : (
            <img
              src={image}
              alt={card.name}
              loading="lazy"
              className="aspect-[488/680] w-full rounded-[4.5%] bg-muted shadow-card transition-transform motion-safe:group-hover:-translate-y-1"
            />
          )}
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[92dvh] w-[calc(100%-1.25rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-lg p-5 sm:grid-cols-[minmax(0,0.83fr)_minmax(0,1.17fr)] sm:gap-6 sm:p-7"
      >
        <CardInfo card={card} setNames={setNames} />
      </DialogContent>
    </Dialog>
  );
}
