import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PackageCard } from "@/components/PackageCard";
import { packages, occasions, difficulties } from "@/data/packages";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop all DIY celebration kits — DIY Celebration Hub" },
      {
        name: "description",
        content: "Browse our full collection of DIY kits — birthdays, Valentine's, parties, anniversaries, graduations and bundles. Filter by occasion, price and difficulty.",
      },
      { property: "og:title", content: "Shop all DIY kits" },
      { property: "og:description", content: "The full collection of DIY celebration kits." },
    ],
  }),
  component: ShopPage,
});

const MAX_PRICE = 250;

function ShopPage() {
  const [query, setQuery] = useState("");
  const [occasion, setOccasion] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);

  const filtered = useMemo(() => {
    return packages.filter((p) => {
      if (query && !p.name.toLowerCase().includes(query.toLowerCase()) && !p.description.toLowerCase().includes(query.toLowerCase())) return false;
      if (occasion !== "all" && p.occasion !== occasion) return false;
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
  }, [query, occasion, difficulty, maxPrice]);

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">The collection</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">All celebrations.</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Filter by occasion, difficulty, or price. Every kit ships ready to set up.
        </p>
      </section>

      <div className="gold-divider mx-auto max-w-7xl" />

      <section className="mx-auto max-w-7xl px-6 py-12 grid gap-12 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-10">
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-primary mb-3 block">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a kit..."
                className="w-full bg-transparent border border-border pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Occasion</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip active={occasion === "all"} onClick={() => setOccasion("all")}>All</FilterChip>
              {occasions.map((o) => (
                <FilterChip key={o.id} active={occasion === o.id} onClick={() => setOccasion(o.id)}>
                  {o.label}
                </FilterChip>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Difficulty</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip active={difficulty === "all"} onClick={() => setDifficulty("all")}>All</FilterChip>
              {difficulties.map((d) => (
                <FilterChip key={d.id} active={difficulty === d.id} onClick={() => setDifficulty(d.id)}>
                  {d.label}
                </FilterChip>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-baseline mb-3">
              <p className="text-xs uppercase tracking-[0.2em] text-primary">Max price</p>
              <p className="font-display text-lg text-primary">GH₵{maxPrice}</p>
            </div>
            <input
              type="range"
              min={50}
              max={MAX_PRICE}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        </aside>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">
            {filtered.length} {filtered.length === 1 ? "kit" : "kits"}
          </p>
          {filtered.length === 0 ? (
            <p className="font-display text-2xl text-muted-foreground">
              No kits match these filters.
            </p>
          ) : (
            <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p, i) => (
                <PackageCard key={p.id} pkg={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs uppercase tracking-[0.15em] px-3 py-1.5 border transition-colors ${
        active
          ? "bg-primary text-primary-foreground border-primary"
          : "border-border text-muted-foreground hover:border-primary hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}
