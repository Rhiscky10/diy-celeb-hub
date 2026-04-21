import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { DIYPackage } from "@/types/diy";

export function PackageCard({ pkg, index = 0 }: { pkg: DIYPackage; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to="/packages/$id"
        params={{ id: pkg.id }}
        className="group block"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <img
            src={pkg.image}
            alt={pkg.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] text-primary bg-noir/70 px-3 py-1 backdrop-blur">
            {pkg.occasion}
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl leading-tight group-hover:text-primary transition-colors">
              {pkg.name}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {pkg.difficulty} setup · ★ {pkg.rating.toFixed(1)}
            </p>
          </div>
          <p className="font-display text-2xl text-primary whitespace-nowrap">GH₵{pkg.price}</p>
        </div>
      </Link>
    </motion.div>
  );
}
