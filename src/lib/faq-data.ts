export const faqSections = [
  {
    id: "format",
    title: "Format & philosophy",
    questions: [
      {
        question: "What is Overextended?",
        answer: "Overextended is an unofficial, nonrotating Magic: The Gathering format created in 2026. Its card pool runs from Tempest through Eventide, including Sixth Edition through Tenth Edition. It brings together cards and archetypes from two overlapping chapters of classic Extended, with its own banlist. The goal is nostalgia with room for new deckbuilding, not an exact reconstruction of a single historical tournament season.",
      },
      {
        question: "Why Tempest through Eventide?",
        answer: "The boundaries are personal as well as practical. Mirrodin through Lorwyn is the era in which the creator started buying cards, while the earlier era became a favorite through playing Premodern. Starting at Tempest and ending at Eventide brings those interests together: Aluren, The Rock and Psychatog can share a card pool with Ravnica shocklands, Tarmogoyf, Dark Confidant and Lorwyn's planeswalkers. The pool stays fixed rather than growing with new releases.",
      },
      {
        question: "Wasn't Overextended already the name of another format?",
        answer: "Yes. Before Modern's introduction in 2011, Gavin Verhey promoted a community format called Overextended with a Mercadian Masques starting point. This project uses the same name but is a different format, with a Tempest starting point, an Eventide endpoint and its own banlist. It is not a continuation of that original project.",
      },
      {
        question: "Does the format use old Magic rules?",
        answer: "No. Overextended uses current Magic rules, as applied in Standard, so it can also be played online. The card pool is historical, but combat damage does not use the stack and mana burn does not return. Current Oracle text applies to the cards.",
      },
    ],
  },
  {
    id: "card-pool",
    title: "Card pool & removal",
    questions: [
      {
        question: "Why aren't Lightning Bolt, Swords to Plowshares or Path to Exile legal?",
        answer: "They are outside the card pool, not banned cards. Lightning Bolt and Swords to Plowshares were not printed in the included expansions or Sixth through Tenth Edition, and Path to Exile first appeared in Conflux in 2009. Their absence is part of the format's identity: choosing between cards such as Smother, Incinerate, Firebolt, Innocent Blood, Porphyry Nodes and Vindicate becomes a meaningful deckbuilding decision rather than defaulting to the same removal package.",
      },
      {
        question: "Were Judge promos considered for Lightning Bolt and Mishra's Factory?",
        answer: "Yes, Judge Gift Cards were briefly included during early testing. One concern was that turn one mana creatures survived too easily without Lightning Bolt; another motivation was making a more accessible Lands-style deck with Mishra's Factory. That exception was ultimately removed because it made the card pool feel arbitrary. The format now uses the listed expansion and core sets, with no Judge-set additions or single-card exceptions. Red still has early answers such as Firebolt, Seal of Fire, Lava Dart and Tarfire.",
      },
      {
        question: "Can I use a newer printing of a legal card?",
        answer: "Yes. Legality depends on whether the card appears in one of the legal sets, not on the edition of the physical copy you use. A later reprint of a legal card is fine; a new card from a later expansion, Commander product or Modern Horizons set is not added to the pool just because it resembles cards from the era.",
      },
    ],
  },
  {
    id: "banlist",
    title: "Banlist & balance",
    questions: [
      {
        question: "How was the banlist created?",
        answer: "The official DCI Extended banlists from September 2005 and August 2008 provided the starting point, followed by additional conservative choices for this combined card pool. Those historical lists are references, not proof that today's format is solved: bringing eras together creates interactions and deckbuilding possibilities that their original metagames did not fully explore. The current banlist is the starting position for testing, not a claim that every decision is final.",
      },
      {
        question: "Why is Brainstorm banned?",
        answer: "This is a conservative design choice, not a claim that Brainstorm has already been proven too strong here. With Onslaught fetchlands, Ravnica shocklands and a wide selection of blue cards available together, the concern is that it becomes a default four copies in blue decks and narrows their construction. Keeping it banned also gives Overextended an identity distinct from Legacy and leaves room for Ponder, Opt and other card selection. Testing may challenge that judgment.",
      },
      {
        question: "Why ban Dread Return without banning Dredge itself?",
        answer: "Dredge still has Golgari Grave-Troll, Stinkweed Imp, Bridge from Below and Cabal Therapy. Dread Return is banned to remove a major explosive reanimation finish while leaving the graveyard engine playable. This does not establish that the remaining deck is fair or that every game is interactive: Dredge can still be very strong, especially before sideboarding, and needs focused testing.",
      },
      {
        question: "Why is Sensei's Divining Top banned?",
        answer: "Top was banned in Extended in 2008, with tournament time concerns central to that decision. Repeated activations and library manipulation can consume considerable time. Its interaction with Counterbalance adds another reason for caution in this pool. Overextended keeps the historical ban rather than assuming that a powerful and time-consuming engine must be part of every blue control deck.",
      },
      {
        question: "Why are Chrome Mox and red rituals legal when Dark Ritual and Lotus Petal are banned?",
        answer: "The format does not ban every form of acceleration. Chrome Mox requires exiling a nonartifact, nonland card and costs a card; Rite of Flame and Seething Song provide red mana and support historical Storm decks such as TEPS. These costs help distinguish them from other accelerants, but they do not guarantee safe combo speeds. Their legality is a starting judgment that needs testing, particularly when several rituals, tutors and engines are combined.",
      },
      {
        question: "Isn't Vampiric Tutor too powerful?",
        answer: "It is one of the clearest cards to keep an eye on. Vampiric Tutor was legal in classic Extended and is in the pool through Sixth Edition. Losing a card and two life, and normally waiting to draw the tutored card, are real costs, but access to almost any answer or combo piece is extremely strong. Its current legality is not a guarantee of balance; combo testing should help establish whether those costs are enough in this environment.",
      },
      {
        question: "Is the metagame already established?",
        answer: "No. The example decks are starting points inspired by historical lists, not tournament results or a tier ranking. Combining eras may create entirely new decks, and a conservative banlist cannot rule out unexpected combinations. Storm shells, Dredge and other potentially explosive engines are important testing targets, alongside fair decks and mana denial. Match results and actual play patterns matter more than assumptions about how strong a card used to be.",
      },
    ],
  },
  {
    id: "comparisons",
    title: "Other formats & cost",
    questions: [
      {
        question: "How is this different from Premodern?",
        answer: "Premodern's card pool runs from Fourth Edition through Scourge. Overextended starts later, at Tempest, and ends later, at Eventide. It therefore loses some earlier staples while gaining Mirrodin, Kamigawa, Ravnica, Time Spiral, Lorwyn and Shadowmoor blocks. Shocklands, equipment and Lorwyn's planeswalkers are among the differences. The formats also have separate banlists; Overextended is not simply Premodern with extra sets.",
      },
      {
        question: "How is this different from Legacy?",
        answer: "Overextended has a fixed historical pool rather than Legacy's expanding one. Original dual lands and Force of Will are outside that pool, Brainstorm is banned, and new Commander or Modern Horizons cards do not enter it. Shocklands, different counterspells and different removal change how familiar archetypes play. It shares some cards and strategies with Legacy, but aims for its own experience rather than being a cheaper copy of it.",
      },
      {
        question: "Is Overextended a budget format or Reserved List free?",
        answer: "Neither is guaranteed. Excluding original dual lands and many older staples avoids some major costs, but legal Reserved List cards such as Intuition, Humility and Recurring Nightmare can still be expensive. Reprintable cards can also carry high prices. A more accessible Lands-style deck was one motivation for the project, but the final card-pool boundaries reflect the chosen era rather than a strict price ceiling. Costs depend on the deck and the market.",
      },
    ],
  },
];