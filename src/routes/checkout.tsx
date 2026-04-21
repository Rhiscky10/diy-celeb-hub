import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteShell } from "@/components/SiteShell";
import { useCart } from "@/hooks/use-cart";
import { packages } from "@/data/packages";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — DIY Celebration Hub" },
      { name: "description", content: "Complete your order and let the moment begin." },
    ],
  }),
  component: CheckoutPage,
});

const DELIVERY_FEE = 8;

const schema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name").max(100),
  customer_email: z.string().trim().email("Valid email required").max(255),
  customer_phone: z.string().trim().min(7, "Phone number required").max(30),
  delivery_address: z.string().trim().min(5, "Address required").max(300),
  delivery_city: z.string().trim().min(2, "City required").max(100),
  delivery_notes: z.string().trim().max(500).optional().or(z.literal("")),
  payment_method: z.enum(["mobile_money", "bank_transfer", "cash"]),
});

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    delivery_address: "",
    delivery_city: "",
    delivery_notes: "",
    payment_method: "mobile_money" as "mobile_money" | "bank_transfer" | "cash",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);

  if (items.length === 0) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-3xl px-6 py-32 text-center">
          <p className="font-display text-3xl text-muted-foreground">There's nothing to check out yet.</p>
          <Link to="/shop" className="mt-8 inline-flex bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors">
            Browse kits
          </Link>
        </div>
      </SiteShell>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setErrors({});
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const orderItems = items.map((i) => {
        const pkg = packages.find((p) => p.id === i.packageId)!;
        return {
          packageId: pkg.id,
          name: pkg.name,
          price: pkg.price,
          quantity: i.quantity,
          image: pkg.image,
        };
      });

      const { data, error: dbError } = await supabase
        .from("orders")
        .insert({
          ...parsed.data,
          delivery_notes: parsed.data.delivery_notes || null,
          items: orderItems,
          subtotal,
          delivery_fee: DELIVERY_FEE,
          total,
        })
        .select("id")
        .single();

      if (dbError) throw dbError;
      clear();
      navigate({ to: "/order/$id", params: { id: data.id } });
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Final step</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Checkout</h1>

        <div className="gold-divider my-10" />

        <form onSubmit={handleSubmit} className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="space-y-10">
            <Section title="Your details">
              <Field label="Full name" error={errors.customer_name}>
                <input className={inputCls} value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
              </Field>
              <Field label="Email" error={errors.customer_email}>
                <input type="email" className={inputCls} value={form.customer_email} onChange={(e) => setForm({ ...form, customer_email: e.target.value })} />
              </Field>
              <Field label="Phone" error={errors.customer_phone}>
                <input type="tel" className={inputCls} value={form.customer_phone} onChange={(e) => setForm({ ...form, customer_phone: e.target.value })} />
              </Field>
            </Section>

            <Section title="Delivery">
              <Field label="Street address" error={errors.delivery_address}>
                <input className={inputCls} value={form.delivery_address} onChange={(e) => setForm({ ...form, delivery_address: e.target.value })} />
              </Field>
              <Field label="City" error={errors.delivery_city}>
                <input className={inputCls} value={form.delivery_city} onChange={(e) => setForm({ ...form, delivery_city: e.target.value })} />
              </Field>
              <Field label="Notes (optional)" error={errors.delivery_notes}>
                <textarea rows={3} className={inputCls} value={form.delivery_notes} onChange={(e) => setForm({ ...form, delivery_notes: e.target.value })} placeholder="Gate code, leave at door, etc." />
              </Field>
            </Section>

            <Section title="Payment">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { id: "mobile_money", label: "Mobile Money", desc: "Pay on delivery via mobile" },
                  { id: "bank_transfer", label: "Bank Transfer", desc: "Receive details by email" },
                  { id: "cash", label: "Cash", desc: "Pay courier at the door" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`cursor-pointer border p-5 transition-colors ${
                      form.payment_method === opt.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      className="sr-only"
                      value={opt.id}
                      checked={form.payment_method === opt.id}
                      onChange={() => setForm({ ...form, payment_method: opt.id as typeof form.payment_method })}
                    />
                    <p className="font-display text-lg">{opt.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{opt.desc}</p>
                  </label>
                ))}
              </div>
            </Section>
          </div>

          <aside className="lg:sticky lg:top-32 self-start border border-border/60 p-8 bg-card/40">
            <h2 className="font-display text-2xl">Order summary</h2>
            <div className="gold-divider my-5" />
            <ul className="space-y-3 text-sm">
              {items.map((i) => {
                const pkg = packages.find((p) => p.id === i.packageId)!;
                return (
                  <li key={pkg.id} className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{pkg.name} × {i.quantity}</span>
                    <span className="tabular-nums">GH₵{(pkg.price * i.quantity).toFixed(0)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="gold-divider my-5" />
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>GH₵{subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>GH₵{DELIVERY_FEE.toFixed(2)}</dd></div>
            </dl>
            <div className="gold-divider my-5" />
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-[0.2em] text-primary">Total</span>
              <span className="font-display text-3xl text-primary">GH₵{total.toFixed(2)}</span>
            </div>
            {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full bg-primary text-primary-foreground px-6 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors disabled:opacity-60"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
            <p className="mt-3 text-[11px] text-muted-foreground text-center">
              Mock payments. No card will be charged.
            </p>
          </aside>
        </form>
      </section>
    </SiteShell>
  );
}

const inputCls =
  "w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl mb-5">{title}</h2>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
