import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PackageCard } from "@/components/PackageCard";
import { getPackage, packages } from "@/data/packages";
import type { DIYPackage } from "@/types/diy";
import { useCart } from "@/hooks/use-cart";

export const Route = createFileRoute("/packages/$id")({
  loader: ({ params }): { pkg: DIYPackage } => {
    const pkg = getPackage(params.id);
    if (!pkg) throw notFound();
    return { pkg };
  },
  head: ({ loaderData }) => {
    const pkg = loaderData?.pkg;
    if (!pkg) return { meta: [{ title: "Package not found" }] };
    return {
      meta: [
        { title: `${pkg.name} — DIY Celebration Hub` },
        { name: "description", content: pkg.description },
        { property: "og:title", content: pkg.name },
        { property: "og:description", content: pkg.description },
        { property: "og:image", content: pkg.image },
        { name: "twitter:image", content: pkg.image },
      ],
    };
  },
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-5xl">Kit not found</h1>
        <Link to="/shop" className="mt-8 inline-block text-primary text-xs uppercase tracking-[0.2em] border-b border-primary/40 pb-1">
          Back to shop →
        </Link>
      </div>
    </SiteShell>
  ),
  component: PackagePage,
});

function PackagePage() {
  const { pkg } = Route.useLoaderData() as { pkg: DIYPackage };
  const { add } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const related = packages.filter((p) => p.id !== pkg.id && p.occasion === pkg.occasion).slice(0, 3);

  const handleAdd = () => {
    add(pkg.id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="aspect-[4/5] overflow-hidden bg-muted"
        >
          <img src={pkg.image} alt={pkg.name} className="h-full w-full object-cover" />
        </motion.div>

        <div className="lg:pt-12">
          <Link to="/shop" className="text-xs uppercase tracking-[0.2em] text-primary">← Back to shop</Link>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">{pkg.occasion} · {pkg.difficulty} setup</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl leading-[1.05] text-balance">{pkg.name}</h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">{pkg.description}</p>

          <div className="mt-8 flex items-baseline gap-4">
            <p className="font-display text-4xl text-primary">GH₵{pkg.price}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              ★ {pkg.rating.toFixed(1)} · {pkg.stock} in stock
            </p>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAdd}
              className="flex-1 bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors inline-flex items-center justify-center gap-2"
            >
              {added ? (<><Check className="h-4 w-4" /> Added to cart</>) : "Add to cart"}
            </button>
            <button
              onClick={() => { add(pkg.id, 1); navigate({ to: "/checkout" }); }}
              className="px-8 py-4 text-xs uppercase tracking-[0.2em] border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Buy now
            </button>
          </div>

          <div className="gold-divider my-12" />

          <div>
            <h2 className="font-display text-2xl">What's inside</h2>
            <ul className="mt-5 space-y-3">
              {pkg.itemsIncluded.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="text-primary mt-0.5">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl">Setup, step by step</h2>
            <ol className="mt-5 space-y-5">
              {pkg.setupSteps.map((step, i) => (
                <li key={i} className="flex gap-5">
                  <span className="font-display text-2xl text-primary/70 leading-none w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border/50">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">You might also love</p>
            <h2 className="mt-3 font-display text-4xl">More for this occasion</h2>
            <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-3">
              {related.map((p, i) => <PackageCard key={p.id} pkg={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
