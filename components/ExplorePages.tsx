import Link from "next/link";
import { pages } from "@/lib/pages";

export default function ExplorePages() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-5 md:px-8">
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Find the right space in Agra</h2>
      <div className="flex flex-wrap gap-3">
        {pages.map((p) => (
          <Link key={p.slug} href={`/${p.slug}`} className="rounded-full border border-gold/40 text-gold px-4 py-2 text-sm hover:bg-gold hover:text-ink transition-colors">
            {p.navLabel}
          </Link>
        ))}
      </div>
    </section>
  );
}
