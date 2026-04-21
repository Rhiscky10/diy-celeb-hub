import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us — DIY Celebration Hub" },
      { name: "description", content: "Questions, custom kits, or wholesale inquiries? Get in touch with the DIY Celebration Hub team." },
      { property: "og:title", content: "Contact — DIY Celebration Hub" },
      { property: "og:description", content: "Reach our team for any inquiry." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(10).max(1000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const map: Record<string, string> = {};
      r.error.issues.forEach((i) => i.path[0] && (map[i.path[0] as string] = i.message));
      setErrors(map);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 grid gap-16 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Get in touch</p>
          <h1 className="mt-6 font-display text-5xl md:text-6xl leading-[1.05] text-balance">
            Tell us about the <span className="italic text-primary">moment</span> you're planning.
          </h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            For custom kits, wholesale, press, or simply a question about a setup — we read every message.
          </p>
          <div className="gold-divider my-10" />
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-primary">Email</dt>
              <dd className="mt-1 text-muted-foreground">lexis1234arrhur@gmail.com</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-primary">Hours</dt>
              <dd className="mt-1 text-muted-foreground">Mon–Fri, 9am–6pm</dd>
            </div>
          </dl>
        </div>

        <div>
          {sent ? (
            <div className="border border-primary/40 p-10 text-center">
              <p className="font-display text-3xl text-primary">Message received.</p>
              <p className="mt-4 text-sm text-muted-foreground">We'll respond within one working day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Field label="Name" error={errors.name}>
                <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </Field>
              <Field label="Message" error={errors.message}>
                <textarea rows={6} className={inputCls} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </Field>
              <button type="submit" className="bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-deep transition-colors">
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </SiteShell>
  );
}

const inputCls = "w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
