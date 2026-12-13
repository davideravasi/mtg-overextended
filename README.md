# MTG Overextended

So I want to build a website for a custom MTG (Magic the gathering) format I'm creating.

The website needs to be simple, just a page with some explanation on the format, a list of banned cards and a section with some example decklist.

For example, here is a successful custom format website: https://premodernmagic.com/

I already made a website with google sites for my format but the UI sucks, here is what I made so far:
https://sites.google.com/view/mtgoverextended/home-page

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ba718d31-b705-4443-a602-1e3bf27fbb7f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Card Library

The `/cards` page loads a static snapshot of [Scryfall Default Cards](https://scryfall.com/docs/api/bulk-data). Search runs in the browser. The banlist comes from `src/lib/format-data.ts` at runtime, so banlist changes take effect without a new import.

To refresh Oracle text or update the eligible sets, use Node.js 22.18 or newer.

```sh
npm run cards:import
npm test
```

You can also run `npm run cards:import -- /path/to/default-cards.jsonl.gz` with a downloaded export. The importer regenerates `src/data/card-library.json` with one entry per Oracle ID, including the Time Spiral timeshifted sheet. Only the compact snapshot belongs in Git.

The library shows the earliest regular English paper printing by default. With an expansion filter, the artwork, collector number, rarity, date and Scryfall link come from the first selected set that matches the card and any rarity filter. Each card appears once.

## Decklist Validator

The `/validator` page checks English decklists in the browser against the same card pool and banlist as the library. It counts copies across both sections. Use a `Sideboard` heading to remove any ambiguity about blank lines between sections.

For public links, `/api/deck-import` requests only the selected deck from Archidekt, TappedOut or Moxfield. The editor displays the imported text so players can review the two sections. Private or unavailable decks fall back to pasting a text export.

[Moxfield requires approval for API access](https://moxfield.com/help/help-articles/faq#moxfield-api). Once approved, configure the identifier they issue in the server-only `MOXFIELD_USER_AGENT` environment variable. Until then, Moxfield links offer the text export workflow without contacting Moxfield.
