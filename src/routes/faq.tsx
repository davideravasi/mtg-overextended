import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { faqSections, type FaqQuestion } from "@/lib/faq-data";

const description = "Understand Overextended: its Tempest–Eventide card pool, current rules, banlist philosophy, playtesting and differences from Premodern and Legacy.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Overextended MTG" },
      { name: "description", content: description },
      { property: "og:title", content: "FAQ — Overextended MTG" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://overextended-deck-compass.lovable.app/faq" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://overextended-deck-compass.lovable.app/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 text-foreground sm:py-20">
      <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the format
      </Link>
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 text-xs text-muted-foreground">OVEREXTENDED</p>
        <h1 className="font-display text-4xl sm:text-5xl">Frequently Asked Questions</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          The idea behind the format, the choices that shape it, and the questions still open to playtesting.
        </p>
      </div>
      <nav aria-label="FAQ topics" className="mb-12 flex flex-wrap gap-x-6 gap-y-3 border-y border-border py-5 text-sm">
        {faqSections.map((section) => (
          <a key={section.id} href={`#${section.id}`} className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
            {section.title}
          </a>
        ))}
      </nav>
      <div className="space-y-14">
        {faqSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-36 sm:scroll-mt-24" aria-labelledby={`${section.id}-heading`}>
            <h2 id={`${section.id}-heading`} className="mb-5 border-l-4 border-action pl-4 font-display text-2xl">{section.title}</h2>
            <div className="divide-y divide-border border-y border-border">
              {section.questions.map((item, index) => (
                <details key={item.question} className="group" open={section.id === "format" && index === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 font-bold hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                  </summary>
                  <FaqAnswer answer={item.answer} />
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-6 text-sm">
        <Link to="/" hash="sets" className="text-primary underline underline-offset-4">Legal sets</Link>
        <Link to="/" hash="banlist" className="text-primary underline underline-offset-4">Current banlist</Link>
        <Link to="/decks" className="text-primary underline underline-offset-4">Example decklists</Link>
      </div>
    </main>
  );
}
function FaqAnswer({ answer }: { answer: FaqQuestion["answer"] }) {
  if (typeof answer === "string") {
    return <p className="max-w-4xl pb-6 leading-relaxed text-muted-foreground">{answer}</p>;
  }
  return (
    <div className="max-w-4xl space-y-4 pb-6 leading-relaxed text-muted-foreground">
      {answer.map((block, blockIndex) =>
        "list" in block ? (
          <ul key={blockIndex} className={block.compact ? "list-disc columns-2 gap-x-10 pl-5 sm:columns-3" : "list-disc space-y-3 pl-5"}>
            {block.list.map((entry) => (
              <li key={entry} className="break-inside-avoid">{entry}</li>
            ))}
          </ul>
        ) : (
          <p key={blockIndex}>
            {block.paragraph.map((part, partIndex) =>
              typeof part === "string" ? (
                part
              ) : (
                <a key={partIndex} href={part.href} target="_blank" rel="noopener noreferrer" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                  {part.text}
                </a>
              ),
            )}
          </p>
        ),
      )}
    </div>
  );
}
