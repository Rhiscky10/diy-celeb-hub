import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { supabase } from "@/integrations/supabase/client";

type OrderItem = { packageId: string; name: string; price: number; quantity: number; image: string };

export const Route = createFileRoute("/order/$id")({
  loader: async ({ params }) => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", params.id)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw notFound();
    return { order: data };
  },
  head: ({ params }) => ({
    meta: [
      { title: `Order confirmed — DIY Celebration Hub` },
      { name: "description", content: `Order confirmation ${params.id}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-5xl">Order not found</h1>
        <Link to="/shop" className="mt-8 inline-block text-primary text-xs uppercase tracking-[0.2em] border-b border-primary/40 pb-1">
          Back to shop →
        </Link>
      </div>
    </SiteShell>
  ),
  errorComponent: ({ error }) => (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-4xl">Couldn't load order</h1>
        <p className="mt-4 text-muted-foreground text-sm">{error.message}</p>
      </div>
    </SiteShell>
  ),
  component: OrderPage,
});

const PAYMENT_LABEL: Record<string, string> = {
  mobile_money: "Mobile Money",
  bank_transfer: "Bank Transfer",
  cash: "Cash on delivery",
};

function OrderPage() {
  const { order } = Route.useLoaderData();
  const items = (order.items as unknown as OrderItem[]) || [];

  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-24">
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 rounded-full border border-primary inline-flex items-center justify-center">
            <Check className="h-7 w-7 text-primary" />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">Order placed</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl text-balance">
            The moment is on its way.
          </h1>
          <p className="mt-5 max-w-lg text-muted-foreground leading-relaxed">
            Thank you, <span className="text-foreground">{order.customer_name}</span>. We've sent a confirmation to
            <span className="text-foreground"> {order.customer_email}</span>. Your kit will arrive in 2–4 working days.
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Order ID · {order.id.slice(0, 8)}
          </p>
        </div>

        <div className="gold-divider my-12" />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl">Delivery</h2>
            <div className="mt-4 text-sm text-muted-foreground space-y-1">
              <p>{order.delivery_address}</p>
              <p>{order.delivery_city}</p>
              <p>{order.customer_phone}</p>
              {order.delivery_notes && <p className="italic mt-2">"{order.delivery_notes}"</p>}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl">Payment</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              {PAYMENT_LABEL[order.payment_method] ?? order.payment_method}
              <br />
              <span className="text-xs uppercase tracking-[0.18em] text-primary">Status: {order.status}</span>
            </p>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-2xl mb-5">Your kits</h2>
          <ul className="divide-y divide-border/60 border-t border-b border-border/60">
            {items.map((it) => (
              <li key={it.packageId} className="py-4 flex items-center gap-4">
                <img src={it.image} alt={it.name} className="w-16 h-20 object-cover bg-muted" />
                <div className="flex-1">
                  <p className="font-display text-lg">{it.name}</p>
                  <p className="text-xs text-muted-foreground">Qty {it.quantity}</p>
                </div>
                <p className="font-display text-lg text-primary">GH₵{(it.price * it.quantity).toFixed(0)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between items-baseline">
            <span className="text-xs uppercase tracking-[0.2em] text-primary">Total paid</span>
            <span className="font-display text-3xl text-primary">GH₵{Number(order.total).toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link to="/shop" className="inline-flex border border-primary text-primary px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground transition-colors">
            Plan another moment
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
