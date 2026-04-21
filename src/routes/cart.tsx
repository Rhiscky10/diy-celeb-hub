import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { useCart } from "@/hooks/use-cart";
import { packages } from "@/data/packages";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — DIY Celebration Hub" },
      { name: "description", content: "Review the kits in your cart and proceed to checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();

  const detailed = items
    .map((i) => ({ item: i, pkg: packages.find((p) => p.id === i.packageId) }))
    .filter((x): x is { item: typeof items[number]; pkg: NonNullable<typeof x.pkg> } => Boolean(x.pkg));

  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Your selection</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Cart</h1>

        <div className="gold-divider my-10" />

        {detailed.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-muted-foreground">Your cart is empty.</p>
            <Link
              to="/shop"
              className="mt-8 inline-flex bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors"
            >
              Browse the kits
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
            <ul className="divide-y divide-border/60">
              {detailed.map(({ item, pkg }) => (
                <li key={pkg.id} className="py-6 flex gap-5">
                  <Link to="/packages/$id" params={{ id: pkg.id }} className="shrink-0">
                    <img src={pkg.image} alt={pkg.name} className="w-24 h-32 object-cover bg-muted" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-4">
                      <Link to="/packages/$id" params={{ id: pkg.id }}>
                        <h3 className="font-display text-2xl hover:text-primary transition-colors">{pkg.name}</h3>
                      </Link>
                      <button onClick={() => remove(pkg.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{pkg.occasion}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-border">
                        <button onClick={() => setQty(pkg.id, item.quantity - 1)} className="px-3 py-2 text-muted-foreground hover:text-primary" aria-label="Decrease">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-4 text-sm tabular-nums">{item.quantity}</span>
                        <button onClick={() => setQty(pkg.id, item.quantity + 1)} className="px-3 py-2 text-muted-foreground hover:text-primary" aria-label="Increase">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-display text-xl text-primary">GH₵{(pkg.price * item.quantity).toFixed(0)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="lg:sticky lg:top-32 self-start border border-border/60 p-8 bg-card/40">
              <h2 className="font-display text-2xl">Summary</h2>
              <div className="gold-divider my-5" />
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>GH₵{subtotal.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd className="text-muted-foreground">Calculated at checkout</dd></div>
              </dl>
              <div className="gold-divider my-5" />
              <div className="flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-[0.2em] text-primary">Total</span>
                <span className="font-display text-3xl text-primary">GH₵{subtotal.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="mt-8 block text-center bg-primary text-primary-foreground px-6 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors"
              >
                Proceed to checkout
              </Link>
              <Link to="/shop" className="mt-3 block text-center text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">
                Continue browsing
              </Link>
            </aside>
          </div>
        )}
      </section>
    </SiteShell>
  );
}
