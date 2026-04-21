import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="mt-32 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <h3 className="font-display text-4xl text-balance">
              Bring the moment <span className="italic text-primary">home.</span>
            </h3>
            <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
              Be first to receive new kits, seasonal drops, and quiet rituals worth setting up for.
            </p>
            {sent ? (
              <p className="mt-6 text-sm text-primary">Welcome aboard. Watch your inbox.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setSent(true);
                }}
                className="mt-6 flex max-w-md gap-2 border-b border-primary/40 pb-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground/60"
                />
                <button type="submit" className="text-xs uppercase tracking-[0.2em] text-primary">
                  Subscribe →
                </button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">
                Explore
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/shop" className="hover:text-foreground">All kits</Link></li>
                <li><Link to="/about" className="hover:text-foreground">Our story</Link></li>
                <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">
                Help
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Delivery info</li>
                <li>Returns</li>
                <li>FAQ</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="gold-divider mt-16" />
        <p className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          © {new Date().getFullYear()} DIY Celebration Hub. Crafted with care.
        </p>
      </div>
    </footer>
  );
}
