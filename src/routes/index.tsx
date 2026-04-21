import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteShell } from "@/components/SiteShell";
import { PackageCard } from "@/components/PackageCard";
import { packages } from "@/data/packages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DIY Celebration Hub — Create the moment at home" },
      {
        name: "description",
        content:
          "Premium DIY kits for birthdays, Valentine's, parties and more. Everything you need to create unforgettable celebrations at home, delivered.",
      },
      { property: "og:title", content: "DIY Celebration Hub" },
      {
        property: "og:description",
        content: "Premium DIY celebration kits delivered to your door.",
      },
    ],
  }),
  component: HomePage,
});

const featured = packages.slice(0, 6);

const steps = [
  { n: "01", title: "Choose your moment", body: "Browse curated kits built around real occasions — from quiet anniversaries to rooftop parties." },
  { n: "02", title: "We deliver everything", body: "One box. Every item. No last-minute store runs, no missing pieces." },
  { n: "03", title: "Set it up in under an hour", body: "Step-by-step illustrated guides. No experience required, only intention." },
];

const testimonials = [
  { quote: "I set up the Love in Bloom kit while he was at work. He cried. I cried. Best $119 I've ever spent.", name: "Amelia R.", where: "Lagos" },
  { quote: "Threw my daughter's 8th birthday in 45 minutes. Looked like a stylist had been there for hours.", name: "Marcus T.", where: "Nairobi" },
  { quote: "The Anniversary Twilight kit turned a Tuesday into something we'll talk about for years.", name: "Priya & Sam", where: "Cape Town" },
];

const faqs = [
  { q: "How quickly do you deliver?", a: "Standard delivery is 2–4 working days. Express options are available at checkout for major cities." },
  { q: "Are the kits reusable?", a: "Most non-consumables (banners, lanterns, frames, tea lights) are reusable. Each kit lists what's keepsake-quality." },
  { q: "Can I customize a kit?", a: "Bundles include blank components for personalization. For full custom builds, contact our concierge team." },
  { q: "What if something is missing?", a: "We replace any missing item within 24 hours, no questions asked. Each box ships with a checklist." },
];

function HomePage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-40 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-32 md:pt-32 md:pb-40">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-xs uppercase tracking-[0.3em] text-primary"
          >
            DIY celebration kits · delivered
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance max-w-5xl"
          >
            Create the moment.
            <br />
            <span className="italic text-primary">Don't just buy it.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            Curated DIY kits for birthdays, Valentine's, anniversaries and parties.
            Every piece you need, with a guide that turns your space into the moment.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/shop"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors"
            >
              Shop the collection
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center border-b border-primary/40 text-xs uppercase tracking-[0.2em] text-primary pb-1 hover:border-primary transition-colors"
            >
              Our philosophy →
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute -right-20 top-32 hidden lg:block w-[480px] h-[600px]"
        >
          <img
            src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=85"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background/60" />
        </motion.div>
      </section>

      <div className="gold-divider mx-auto max-w-7xl" />

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Featured</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">This season's kits</h2>
          </div>
          <Link to="/shop" className="hidden md:inline text-xs uppercase tracking-[0.2em] text-primary border-b border-primary/40 pb-1">
            View all →
          </Link>
        </div>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <PackageCard key={p.id} pkg={p} index={i} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card/50 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">How it works</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl max-w-2xl">
            Three steps between you and the <span className="italic text-primary">memory.</span>
          </h2>
          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <p className="font-display text-5xl text-primary/60">{s.n}</p>
                <h3 className="mt-4 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Voices</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl max-w-2xl">
          Stories from the moments.
        </h2>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l border-primary/40 pl-6"
            >
              <p className="font-display text-xl leading-snug text-balance">"{t.quote}"</p>
              <footer className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                — {t.name}, {t.where}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card/50 border-y border-border/50">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Quietly answered.</h2>
          <div className="mt-12 divide-y divide-border/60">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer items-center justify-between font-display text-xl">
                  {f.q}
                  <span className="text-primary group-open:rotate-45 transition-transform text-2xl font-light">+</span>
                </summary>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
