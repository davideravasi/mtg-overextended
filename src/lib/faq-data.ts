import { bannedCards } from "./format-data";

export type FaqInline = string | { text: string; href: string };
export type FaqBlock = { paragraph: FaqInline[] } | { list: string[]; compact?: boolean };
export type FaqQuestion = { question: string; answer: string | FaqBlock[] };
export type FaqSection = { id: string; title: string; questions: FaqQuestion[] };

/** Cards on the Overextended banlist because the DCI banned them in Extended. */
export const historicalExtendedBans = [
  "Aether Vial", "Ancient Tomb", "Dark Ritual", "Disciple of the Vault", "Earthcraft", "Entomb", "Frantic Search", "Goblin Lackey",
  "Goblin Recruiter", "Grim Monolith", "Hermit Druid", "Lotus Petal", "Memory Jar", "Oath of Druids", "Replenish", "Sensei's Divining Top",
  "Skullclamp", "Survival of the Fittest", "Time Spiral", "Tinker", "Tolarian Academy", "Windfall", "Yawgmoth's Bargain", "Yawgmoth's Will",
];

export const additionalBans = bannedCards.filter((card) => !historicalExtendedBans.includes(card));
export const extendedBanExceptions = ["Dream Halls", "Metalworker", "Mind Over Matter"];

/** Overextended legality of the cards discussed in the Classic Legacy answer. */
export const classicLegacyBannedPieces = ["Sensei's Divining Top", "Dread Return", "Aether Vial"];
export const classicLegacyLegalPieces = ["Show and Tell", "Sneak Attack"];
export const classicLegacyOutsidePool = ["Swords to Plowshares", "Path to Exile", "Wild Nacatl", "Emrakul, the Aeons Torn", "Natural Order", "Force of Will", "Phyrexian Dreadnought"];

export const faqSections: FaqSection[] = [
  {
    id: "format",
    title: "Format & philosophy",
    questions: [
      {
        question: "What is Overextended?",
        answer: [
          { paragraph: ["Overextended is an unofficial, nonrotating Magic: The Gathering format created in 2026. Its card pool runs from Tempest through Eventide, including Sixth Edition through Tenth Edition."] },
          { paragraph: [
            "Classic Extended rotated in large steps, as shown in ",
            { text: "the rotation history on MTG Wiki", href: "https://mtg.wiki/page/Extended#Online_variant" },
            ". Its two biggest card pools were the one that existed just before the October 2005 rotation, which removed the Tempest, Urza's and Masques blocks, and the one that existed just before the October 2008 rotation, which removed the Invasion and Odyssey blocks as Shards of Alara arrived. Overextended joins those two pools into a single format that never rotates, with its own banlist.",
          ] },
          { paragraph: ["You can revisit a favorite Extended deck and tune it for opponents it never faced in its original season."] },
        ],
      },
      {
        question: "What are the unique selling points of the format?",
        answer: [
          { paragraph: ["Two generations of Extended share a permanent home. You can sleeve up Aluren against Doran Junk, or give Psychatog a mana base with Polluted Delta and Watery Grave. The pool stays fixed, so a deck you build today can keep playing as people discover new matchups."] },
          { paragraph: ["Even choosing a removal spell changes how your deck plays. Lightning Bolt, Swords to Plowshares and Path to Exile all fall outside the pool. A white control deck might choose Condemn to answer an attacker for one mana, or splash black for Vindicate to answer a creature, an enchantment or even a land. In red, Firebolt gives you a second shot through flashback, while Incinerate lets you keep mana open on the opponent’s turn."] },
        ],
      },
      {
        question: "Why Tempest through Eventide?",
        answer: [
          { paragraph: ["Each boundary brings a different generation of Extended decks into the pool."] },
          { list: [
            "Why start at Tempest: Tempest opened the Rath cycle and introduced competitive staples like Wasteland and Intuition. Starting here leaves out the original dual lands and Force of Will while capturing the golden age of old border Extended.",
            "Why end at Eventide: Eventide was the final expansion before Shards of Alara changed card design by introducing mythic rares. Ending here brings Ravnica shocklands, Tarmogoyf, Dark Confidant and the original five Lorwyn planeswalkers into the format, without the power creep that followed.",
            "Two eras in one pool: classic old border engines like Aluren, Psychatog and The Rock can face new border powerhouses like Affinity, Domain Zoo and Doran Junk.",
          ] },
        ],
      },
      {
        question: "Wasn't Overextended already the name of another format?",
        answer: [
          { paragraph: ["Yes. Before Modern's introduction in 2011, Gavin Verhey promoted a community format called Overextended with a Mercadian Masques starting point, as a response to Extended shrinking to four years. Once Wizards of the Coast introduced Modern later that year, the original Overextended never materialized as a lasting format."] },
          { paragraph: ["This project carries the name as a tribute to that community effort, with its own boundaries, Tempest through Eventide, and its own banlist."] },
        ],
      },
      {
        question: "Does the format use old Magic rules?",
        answer: "Overextended uses current Magic rules and Oracle text, including for online play. Combat damage does not use the stack, and there is no mana burn.",
      },
    ],
  },
  {
    id: "card-pool",
    title: "Card pool & printings",
    questions: [
      {
        question: "Were additional sets or box sets considered?",
        answer: [
          { paragraph: ["Yes. Early proposals considered Beatdown, Anthologies, Battle Royale, Portal and Judge Gift Cards. Those releases could have brought in individual staples such as Lightning Bolt and Mishra's Factory."] },
          { paragraph: ["Those proposals made legality depend on isolated reprints and starter sets. The final rule is easier to follow: a card needs a printing in a Tempest–Eventide expansion or Sixth through Tenth Edition. Supplemental sets and promos do not add cards to the pool."] },
        ],
      },
      {
        question: "Can I use a newer printing of a legal card?",
        answer: "Yes. Once a card is legal, you can play any authentic printing of it, including a newer edition or a different border.",
      },
    ],
  },
  {
    id: "banlist",
    title: "Banlist & balance",
    questions: [
      {
        question: "How was the banlist created?",
        answer: [
          { paragraph: [`Of the ${bannedCards.length} cards on our banlist, ${historicalExtendedBans.length} had already been banned by the DCI in Extended. Carrying these bans over from the 2005 and 2008 eras was the natural starting point for Overextended.`] },
          { list: historicalExtendedBans, compact: true },
          { paragraph: [`The remaining ${additionalBans.length} bans were judgment calls we made for the combined card pool. We wanted to limit explosive starts, leave players time to disrupt combos, and keep otherwise distinct decks from adopting the same strategy.`] },
          { list: additionalBans, compact: true },
          { paragraph: ["We can revisit these additional bans as the metagame develops."] },
        ],
      },
      {
        question: "Why are Dream Halls, Metalworker and Mind Over Matter legal if Extended banned them?",
        answer: [
          { paragraph: [
            "All three were on the ",
            { text: "September 2005 Extended banlist", href: "https://hudecekpetr.cz/other/rulebooks/mtr-2005-09-20.pdf#page=6" },
            ". We kept them legal because we think our other bans make it harder to win quickly with them.",
          ] },
          { paragraph: ["Show and Tell can put Dream Halls into play early. With Time Spiral and Windfall banned, though, it’s harder to keep your hand full as you chain spells. Both players can use Dream Halls, so even a tapped-out opponent can discard a blue card to cast Counterspell on your next spell."] },
          { paragraph: ["Metalworker can produce unlimited mana with Staff of Domination and three artifact cards in hand. Banning Ancient Tomb, City of Traitors and Grim Monolith makes it harder to cast Metalworker early, and opponents usually have a turn to remove it before it can tap for mana."] },
          { paragraph: ["Mind Over Matter once turned spare cards into huge amounts of mana by untapping Tolarian Academy, which is banned here. You can still tap Arcanis the Omnipotent to draw three cards, discard one to untap him and repeat. That combo takes two six-mana permanents and is vulnerable to creature removal."] },
        ],
      },
      {
        question: "Isn't the banlist too cautious?",
        answer: "Yes, deliberately so. Some of these cards could break the format. Others could be so efficient that nearly every deck in their color would start with four copies, leaving less room to try something different. We’d rather start cautiously and unban cards later, once we’ve seen how the format plays.",
      },
      {
        question: "Why ban Dread Return without banning Dredge enablers?",
        answer: "Banning Dread Return takes away Dredge’s explosive reanimation finish. Golgari Grave-Troll and Stinkweed Imp still fill the graveyard, and Bridge from Below turns creatures sacrificed to Cabal Therapy into Zombies. How strong that plan is, especially before sideboarding, remains an open question.",
      },
      {
        question: "Why is Sensei's Divining Top banned?",
        answer: "Repeated Top activations take time, often on both players’ turns. Tournament time was a central concern when Extended banned Top in 2008. Overextended keeps that ban, with the Counterbalance interaction giving another reason for caution.",
      },
      {
        question: "Why are Serra's Sanctum and Gaea's Cradle banned?",
        answer: [
          { paragraph: ["Fast decks and explosive combo turns are part of what made Extended fun. We don’t want every game to feel like a midrange mirror, but we do want to limit how far decks can “cheat” on mana."] },
          { paragraph: [
            "Classic Extended set a precedent by ",
            { text: "banning powerful mana sources", href: "https://hudecekpetr.cz/other/rulebooks/mtr-2005-09-20.pdf#page=6" },
            " like Ancient Tomb, Grim Monolith and Tolarian Academy. We’ve applied the same principle to two more lands in Overextended.",
          ] },
          { paragraph: ["With four enchantments in play, Serra’s Sanctum taps for four white mana the turn you play it. With four creatures, Gaea’s Cradle does the same in green. A single land drop can put Enchantress or Elves several turns ahead on mana, and the spells they cast with it can make that same land produce even more next turn."] },
        ],
      },
      {
        question: "Why are Chrome Mox and red rituals legal when Dark Ritual and Lotus Petal are banned?",
        answer: "Chrome Mox asks you to give up a nonartifact, nonland card to produce mana. Rite of Flame and Seething Song produce red mana and help keep historical Storm decks such as TEPS playable. Testing those decks will show how much these costs matter when a player can chain several rituals and tutors in one turn.",
      },
      {
        question: "Why is Mox Diamond banned?",
        answer: [
          { paragraph: ["Mox Diamond taps for one mana of any color, regardless of which land you discard. To get mana from Chrome Mox, you have to exile a nonartifact, nonland card from your hand, and you’re limited to that card’s colors."] },
          { paragraph: ["The difference matters most in Loam decks. On turn one, you could discard a land to Mox Diamond, sacrifice a fetchland for a Forest, then tap both the Forest and the Mox to cast Life from the Loam. You’d get both lands back immediately. We think that gives Loam decks too much acceleration and color fixing for too little cost."] },
        ],
      },
      {
        question: "Why is Gush banned?",
        answer: [
          { paragraph: [
            "Gush and Brainstorm were legal together in Extended. Both ",
            { text: "rotated out in October 2005", href: "https://hudecekpetr.cz/other/rulebooks/mtr-2005-09-20.pdf#page=6" },
            " just as Ravnica introduced the first shocklands. By then, Gush was ",
            { text: "already banned in Legacy", href: "https://hudecekpetr.cz/other/rulebooks/mtr-2005-09-20.pdf#page=8" },
            ".",
          ] },
          { paragraph: ["In Overextended, shocklands make it easy for multicolor decks to play enough Islands for Gush. Take Breeding Pool and Steam Vents. Both count as Islands, so you could tap them for mana, return them to your hand to cast Gush and draw two cards. You could then spend one blue mana on Brainstorm, put both lands on top of your library and shuffle them away with a fetchland."] },
          { paragraph: ["We think Brainstorm and Daze already give blue decks enough of an edge without adding free card draw to the mix."] },
        ],
      },
      {
        question: "Isn't Vampiric Tutor too powerful?",
        answer: "Vampiric Tutor was legal in classic Extended and qualifies here through Sixth Edition. It costs a card and two life, and you usually have to wait for your next draw. Finding exactly the answer or combo piece you need is a considerable payoff. Whether those costs are enough is a priority for combo testing.",
      },
      {
        question: "Why is Parallax Tide banned?",
        answer: [
          { paragraph: ["Parallax Tide can exile up to five lands permanently. Stifle can counter the trigger that would return them. You can also use Chain of Vapor to return Tide to your hand while its exile abilities are still on the stack. That way, the return trigger resolves before the lands leave the battlefield."] },
          { paragraph: [
            "Stifle and Chain of Vapor are useful on their own, so decks with very different game plans can easily adopt the same combo. In Premodern, blue-white Tide Control ",
            { text: "largely replaced traditional Landstill", href: "https://premodernmagic.com/blog/ban-list-update-2026/" },
            ". We banned Tide from the outset to avoid homogenizing blue control decks in Overextended.",
          ] },
        ],
      },
      {
        question: "Why isn't Parallax Wave banned?",
        answer: [
          { paragraph: ["Parallax Wave can exile creatures permanently with Opalescence. With Replenish and Serra’s Sanctum banned, we expect that combo to be harder to assemble and less common."] },
          { paragraph: ["Overextended also gives players two answers unavailable in Premodern. Naming Parallax Wave with Pithing Needle shuts off its exile ability. If Wave targets itself, you can destroy Opalescence with Krosan Grip. Split second prevents another activation in response, and once Wave stops being a creature, it can no longer exile itself."] },
          { paragraph: ["White has few cheap, unconditional answers to creatures in Overextended, so we think it’s worth keeping a powerful removal spell like Wave legal."] },
        ],
      },
      {
        question: "Is the metagame already established?",
        answer: "No. The example decks are starting points drawn from historical lists. The combined pool gives those decks new cards and new opponents, so their old tournament finishes tell only part of the story. Testing across Storm, Dredge, fair decks and mana denial will help establish which strategies hold up.",
      },
    ],
  },
  {
    id: "comparisons",
    title: "Other formats & cost",
    questions: [
      {
        question: "How is this different from Premodern?",
        answer: [
          { paragraph: ["Premodern's card pool runs from Fourth Edition through Scourge. Overextended starts later, at Tempest, and ends later, at Eventide. Several cards that shape Premodern are absent here, including the following."] },
          { list: ["Survival of the Fittest", "Gaea's Cradle", "Replenish", "Oath of Druids", "Phyrexian Dreadnought", "Lion's Eye Diamond", "Stasis", "Gush"], compact: true },
          { paragraph: ["All of these are either banned in Overextended or outside its card pool."] },
          { paragraph: ["In exchange, Overextended gains the Mirrodin, Kamigawa, Ravnica, Time Spiral, Lorwyn and Shadowmoor blocks, which bring shocklands, equipment, creatures like Dark Confidant and Tarmogoyf, and Lorwyn's planeswalkers. The formats also have separate banlists; Overextended is not simply Premodern with extra sets."] },
        ],
      },
      {
        question: "How is this different from Millennium?",
        answer: [
          { paragraph: ["Millennium starts at Mercadian Masques. Overextended also includes the Tempest and Urza’s blocks. Those earlier sets open up strategies of their own and give players more ways to build decks that exist in both formats."] },
          { paragraph: ["The formats also have different banlists. One difference you’ll notice when building a mana base is that Overextended allows fetchlands and Millennium bans them. The Millennium community organizes games on Discord."] },
        ],
      },
      {
        question: "How is this different from Legacy?",
        answer:
          "Legacy grows with new releases. Overextended’s pool ends at Eventide, so later Commander and Modern Horizons cards never enter it. Original dual lands and Force of Will fall outside the pool. Even familiar archetypes play differently when you build their mana bases around shocklands and choose from a different set of counters and removal.",
      },
      {
        question: "Why not just play Classic Legacy?",
        answer: [
          { paragraph: ["Classic Legacy is a community format that keeps Legacy as it was up to Rise of the Eldrazi. Overextended aims for something different:"] },
          { list: ["Lower power level", "A smaller card pool", "No need for original dual lands", "Relatively cheap, if you set Intuition aside"] },
          { paragraph: [
            "The difference shows when you go through ",
            { text: "the Classic Legacy metagame on MTGDecks", href: "https://mtgdecks.net/Classic-Legacy" },
            " deck by deck:",
          ] },
          { list: [
            "Countertop: not available. Sensei's Divining Top is banned.",
            "Maverick and Bant Aggro: not available. Swords to Plowshares and Path to Exile are outside the card pool.",
            "Dredge: playable but weaker, without Dread Return.",
            "Zoo: playable but weaker, without Wild Nacatl.",
            "Sneak and Show keeps its two key spells, Sneak Attack and Show and Tell. Emrakul, the Aeons Torn falls outside the card pool.",
            "Bant Order: not available. Natural Order is outside the card pool.",
            "Merfolk: partly available, without Aether Vial or Force of Will.",
            "Painter: playable only as a blue deck, while in Classic Legacy it is a red and white deck.",
            "Stiflenought: not available. Phyrexian Dreadnought is outside the card pool.",
          ] },
        ],
      },
      {
        question: "Is Overextended a budget format or Reserved List free?",
        answer: "Some Reserved List cards are legal in Overextended, including Humility, Recurring Nightmare, and Intuition. Adapting a Legacy deck can cost less because you don’t need original dual lands. The price of a deck still depends on which Reserved List cards it uses, if any, and how many copies it needs.",
      },
    ],
  },
];
