import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our story — DIY Celebration Hub" },
      { name: "description", content: "We believe celebrations should be created, not outsourced. Here's why we built DIY Celebration Hub." },
      { property: "og:title", content: "Our story — DIY Celebration Hub" },
      { property: "og:description", content: "Why we believe in DIY celebrations." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-6 pt-20 pb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Our philosophy</p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6 font-display text-5xl md:text-7xl leading-[1.0] text-balance"
        >
          The moment is in the <span className="italic text-primary">making</span> of it.
        </motion.h1>
      </section>

      <div className="gold-divider mx-auto max-w-4xl" />

      <section className="mx-auto max-w-2xl px-6 py-16 space-y-8 text-lg leading-relaxed text-muted-foreground">
        <p>
          We started DIY Celebration Hub because the most memorable moments in our lives weren't
          the ones a stylist created — they were the ones we made ourselves, often imperfectly,
          always with intention.
        </p>
        <p>
          A surprise candle path on a Tuesday. A balloon arch hung crookedly by a sibling. A table
          set at golden hour with the linen still creased. These are the moments that age into
          memory.
        </p>
        <p>
          Every kit we ship is built on one belief: <span className="text-foreground">the act of
          setting up is part of the gift.</span> Not the obstacle to it.
        </p>
        <p>
          So we curate. We source the things that matter. We write step-by-step guides that respect
          your time. And we leave the rest — the touches, the playlist, the smile — to you.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {[
            { n: "01", title: "Curated, not crowded", body: "We say no to nine kits for every one we ship. Each component earns its place." },
            { n: "02", title: "Reusable by design", body: "Where possible, we choose materials that survive past the moment. Less waste, more memory." },
            { n: "03", title: "Quietly delivered", body: "Plain boxes, no spoilers. The surprise stays yours to give." },
          ].map((b) => (
            <div key={b.n}>
              <p className="font-display text-4xl text-primary/70">{b.n}</p>
              <h3 className="mt-3 font-display text-xl">{b.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="font-display text-4xl md:text-5xl text-balance">
          Ready to make something <span className="italic text-primary">unforgettable?</span>
        </h2>
        <Link
          to="/shop"
          className="mt-10 inline-flex bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors"
        >
          Browse the kits
        </Link>
      </section>
    </SiteShell>
  );
}
