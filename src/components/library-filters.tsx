import { useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  colors,
  types,
  toggleColor,
  toggle,
  setLabels,
  rarities,
  comparisons,
  supertypes,
  searchCards,
  type Library,
  type Filters,
  type MultiField,
  type StatField,
  type Comparison,
} from "@/lib/card-library";

const stats = { mv: "Mana value", power: "Power", toughness: "Toughness" };
const opFields = { mv: "mvOp", power: "powerOp", toughness: "toughnessOp" } as const;
const statFields = Object.keys(stats) as StatField[];
const multiFields: MultiField[] = ["set", "rarity", "supertype", "subtype", "keyword"];
const field =
  "h-10 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:text-sm";
const pill =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-primary/25 bg-accent px-2 py-1 text-sm text-accent-foreground hover:border-primary";
const iconButton =
  "group relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-primary max-[374px]:size-8";
type Controls = { filters: Filters; change: (next: Filters) => void };

function Hint({ text }: { text: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-8 z-10 hidden whitespace-nowrap rounded-sm bg-foreground px-2 py-1 text-xs text-background sm:group-hover:block sm:group-focus-visible:block"
    >
      {text}
    </span>
  );
}

function CardTypeFilter({ filters, change }: Controls) {
  const selected = filters.type ?? [];
  const summary =
    selected.length > 1 ? selected.length + " types selected" : (selected[0] ?? "All types");
  return (
    <div className="flex items-center gap-3 sm:border-l sm:border-border sm:pl-5">
      <span className="text-sm text-muted-foreground">Card type</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            aria-label={"Card type, " + summary}
            className="h-10 flex-1 justify-between px-3 font-normal shadow-none sm:w-48"
          >
            {summary}
            <ChevronDown className="text-muted-foreground" aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          aria-label="Card type"
          align="end"
          className="w-[var(--radix-dropdown-menu-trigger-width)] min-w-44"
        >
          <DropdownMenuCheckboxItem
            checked={!selected.length}
            onCheckedChange={() => change({ type: undefined })}
            className="cursor-pointer py-2"
          >
            All types
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          {types.map((type) => (
            <DropdownMenuCheckboxItem
              key={type}
              checked={selected.includes(type)}
              onSelect={(event) => event.preventDefault()}
              onCheckedChange={() => change({ type: toggle(selected, type) })}
              className="cursor-pointer py-2"
            >
              {type}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function QuickFilters({ filters, change }: Controls) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
      <div role="group" aria-label="Color" className="flex items-center gap-1 max-[374px]:gap-0">
        <span className="mr-1 text-sm text-muted-foreground max-sm:hidden">Color</span>
        {Object.entries(colors).map(([code, label]) => (
          <button
            key={code}
            type="button"
            className={iconButton}
            aria-label={label}
            aria-pressed={filters.color?.includes(code) ?? false}
            onClick={() => {
              const color = toggleColor(filters.color, code);
              change({ color, exact: color && color !== "C" ? filters.exact : undefined });
            }}
          >
            <img
              className="size-6"
              src={"https://svgs.scryfall.io/card-symbols/" + code + ".svg"}
              alt=""
            />
            <Hint text={label} />
          </button>
        ))}
        {filters.color && filters.color !== "C" && (
          <label className="ml-1 flex cursor-pointer items-center gap-1.5 text-sm max-[374px]:gap-1 max-[374px]:text-xs">
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={!!filters.exact}
              onChange={(e) => change({ exact: e.target.checked || undefined })}
            />{" "}
            Exact
          </label>
        )}
      </div>
      <CardTypeFilter filters={filters} change={change} />
    </div>
  );
}

function labelFor(key: MultiField, value: string) {
  if (key === "set") return setLabels.get(value) ?? value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function chipsFor(f: Filters) {
  const chips: { label: string; remove: Filters }[] = [];
  for (const key of multiFields)
    for (const value of f[key] ?? []) {
      chips.push({ label: labelFor(key, value), remove: { [key]: toggle(f[key], value) } });
    }
  for (const key of statFields)
    if (f[key]) {
      const op = opFields[key];
      chips.push({
        label: [stats[key], comparisons[f[op] ?? "eq"], f[key]].join(" "),
        remove: { [key]: undefined, [op]: undefined },
      });
    }
  if (f.cost) chips.push({ label: "Cost " + f.cost, remove: { cost: undefined } });
  if (f.reserved) chips.push({ label: "Reserved List", remove: { reserved: undefined } });
  return chips;
}

export function ActiveFilters({ filters: f, change, clear }: Controls & { clear: () => void }) {
  const chips = chipsFor(f);
  for (const code of f.color ?? "") {
    const color = toggleColor(f.color, code);
    chips.push({
      label: colors[code as keyof typeof colors],
      remove: { color, exact: color ? f.exact : undefined },
    });
  }
  for (const value of f.type ?? [])
    chips.push({ label: value, remove: { type: toggle(f.type, value) } });
  if (!chips.length) return null;
  return (
    <div
      className="flex flex-wrap items-center gap-2 border-t border-border pt-3"
      aria-label="Active filters"
    >
      {chips.map(({ label, remove }) => (
        <button
          type="button"
          key={label}
          className={cn(pill, "max-w-full wrap-anywhere")}
          onClick={() => change(remove)}
          aria-label={"Remove " + label}
        >
          {label} <X className="size-3.5 shrink-0" aria-hidden />
        </button>
      ))}
      <button
        type="button"
        className="cursor-pointer px-1 text-sm text-primary underline underline-offset-4"
        onClick={clear}
      >
        Clear all
      </button>
    </div>
  );
}

function Multiple({
  name,
  fieldKey,
  values,
  filters,
  change,
}: Controls & { name: string; fieldKey: MultiField; values: string[] }) {
  const chosen = filters[fieldKey] ?? [];
  function pick(value: string) {
    if (value) change({ [fieldKey]: toggle(chosen, value) });
  }
  return (
    <div className="min-w-0 space-y-2">
      <label className="block text-sm font-bold">
        {name}
        <select
          aria-label={name}
          className={cn(field, "mt-1 font-normal")}
          value=""
          onChange={(e) => pick(e.target.value)}
        >
          <option value="">{chosen.length ? "Add another…" : "Any"}</option>
          {values
            .filter((value) => !chosen.includes(value))
            .map((v) => (
              <option key={v} value={v}>
                {labelFor(fieldKey, v)}
              </option>
            ))}
        </select>
      </label>
      {chosen.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {chosen.map((v) => (
            <button
              type="button"
              className={pill}
              key={v}
              onClick={() => pick(v)}
              aria-label={"Remove " + labelFor(fieldKey, v)}
            >
              {labelFor(fieldKey, v)}
              <X className="size-3" aria-hidden />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function NumberFilter({ kind, filters: f, change }: Controls & { kind: StatField }) {
  const label = stats[kind];
  const op = opFields[kind];
  const [min, max] = kind === "mv" ? [0, 16] : [-1, 14];
  const values = Array.from({ length: max - min + 1 }, (_, i) => String(i + min));
  if (kind !== "mv") values.push("*", "1+*");
  const variable = f[kind]?.includes("*");
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 text-sm font-bold">{label}</legend>
      <div className="flex gap-1">
        <select
          className={cn(field, "w-14 shrink-0")}
          disabled={variable}
          value={f[op] ?? "eq"}
          aria-label={label + " comparison"}
          onChange={(e) => change({ [op]: e.target.value as Comparison })}
        >
          {Object.entries(comparisons).map(([key, symbol]) => (
            <option key={key} value={key}>
              {symbol}
            </option>
          ))}
        </select>
        <select
          className={field}
          aria-label={label}
          value={f[kind] ?? ""}
          onChange={(e) =>
            change({
              [kind]: e.target.value || undefined,
              [op]: e.target.value.includes("*") ? undefined : f[op],
            })
          }
        >
          <option value="">Any</option>
          {values.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}

function AdvancedForm({
  library,
  filters,
  apply,
}: {
  library: Library;
  filters: Filters;
  apply: (f: Filters) => void;
}) {
  const [draft, setDraft] = useState(filters);
  const controls = {
    filters: draft,
    change: (patch: Filters) => setDraft((prev) => ({ ...prev, ...patch })),
  };
  const count = searchCards(library.cards, draft).length;
  function submit() {
    const next = { ...draft, cost: draft.cost?.trim().toUpperCase() || undefined };
    for (const key of statFields)
      if (!next[key] || next[opFields[key]] === "eq") delete next[opFields[key]];
    apply(next);
  }
  return (
    <form
      className="flex min-h-0 flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="border-b border-border p-5">
        <DialogTitle className="font-display text-2xl">Filters</DialogTitle>
        <DialogDescription className="mt-1">
          Combine colors, card types and abilities to narrow your search.
        </DialogDescription>
      </div>
      <div className="min-h-0 space-y-5 overflow-y-auto overscroll-contain px-3 py-5 sm:px-5">
        <QuickFilters {...controls} />
        <div className="grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
          {statFields.map((key) => (
            <NumberFilter key={key} kind={key} {...controls} />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold">
            Exact mana cost
            <input
              className={cn(field, "mt-1 font-normal")}
              type="text"
              maxLength={40}
              placeholder="e.g. 1UU or {1}{U}{U}"
              value={draft.cost ?? ""}
              onChange={(e) => controls.change({ cost: e.target.value })}
            />
          </label>
          <Multiple {...controls} name="Expansion" fieldKey="set" values={[...setLabels.keys()]} />
          <Multiple {...controls} name="Subtype" fieldKey="subtype" values={library.subtypes} />
          <Multiple {...controls} name="Keyword" fieldKey="keyword" values={library.keywords} />
        </div>
        {(["rarity", "supertype"] as const).map((key) => (
          <fieldset key={key}>
            <legend className="mb-1.5 text-sm font-bold">
              {key === "rarity" ? "Rarity in eligible sets" : "Supertype"}
            </legend>
            <div className="flex flex-wrap gap-2">
              {(key === "rarity" ? rarities : supertypes).map((v) => (
                <Button
                  type="button"
                  key={v}
                  variant="outline"
                  aria-pressed={draft[key]?.includes(v) ?? false}
                  className="px-3 shadow-none aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-primary"
                  onClick={() => controls.change({ [key]: toggle(draft[key], v) })}
                >
                  {labelFor(key, v)}
                </Button>
              ))}
            </div>
          </fieldset>
        ))}
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            checked={!!draft.reserved}
            onChange={(e) => controls.change({ reserved: e.target.checked || undefined })}
          />
          Reserved List only
        </label>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-4 sm:px-5">
        <Button
          variant="ghost"
          type="button"
          className="px-1 text-primary"
          onClick={() => setDraft({ q: filters.q, sort: filters.sort, view: filters.view })}
        >
          Reset filters
        </Button>
        <Button className="px-2 font-bold sm:px-4" type="submit">
          Show {count.toLocaleString("en-US")} {count === 1 ? "card" : "cards"}
        </Button>
      </div>
    </form>
  );
}

export function AdvancedFilters({
  library,
  filters,
  apply,
}: {
  library: Library | undefined;
  filters: Filters;
  apply: (f: Filters) => void;
}) {
  const [open, setOpen] = useState(false);
  const count = chipsFor(filters).length;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          disabled={!library}
          className="h-11 px-3 font-bold shadow-none max-[374px]:w-11 max-[374px]:px-0 sm:px-5"
        >
          <SlidersHorizontal aria-hidden />
          <span className="max-[374px]:sr-only">
            Filters{count > 0 && <span className="max-sm:sr-only"> ({count})</span>}
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[92dvh] w-[calc(100%-1rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-lg p-0">
        {library && (
          <AdvancedForm
            library={library}
            filters={filters}
            apply={(next) => {
              apply(next);
              setOpen(false);
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
