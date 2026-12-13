import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, MessageCircle, Check } from "lucide-react";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { pages, getPage } from "@/lib/pages";
import { SITE_URL, PHONE_DISPLAY, PHONE_TEL, PHONE_INTL, WA } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPage((await params).slug);
  if (!p) return {};
  const url = `${SITE_URL}/${p.slug}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { type: "website", url, locale: "en_IN", title: p.title, description: p.description, images: [{ url: `/images/${p.image}`, alt: p.imageAlt }] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [`/images/${p.image}`] },
  };
}

export default async function SeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPage((await params).slug);
  if (!p) notFound();
  const url = `${SITE_URL}/${p.slug}`;
  const related = p.related.map(getPage).filter(Boolean) as typeof pages;
  const wa = `${WA}?text=${encodeURIComponent(`Hi, I saw your page "${p.h1}". I am interested.`)}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url, name: p.title, description: p.description,
        isPartOf: { "@id": `${SITE_URL}#website` }, inLanguage: "en-IN",
        primaryImageOfPage: `${SITE_URL}/images/${p.image}`,
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-speakable]"] },
      },
      {
        "@type": "Service", name: p.offer, serviceType: p.offer, url,
        provider: { "@id": `${SITE_URL}#owner` },
        areaServed: { "@type": "City", name: "Agra" },
        description: p.description,
        image: [p.image, ...p.gallery.map((x) => x.src.replace("/images/", ""))].map((f) => `${SITE_URL}/images/${f.replace(/^\/images\//, "")}`),
        telephone: PHONE_TEL,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: p.navLabel, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="sticky top-0 z-30 bg-ink/90 backdrop-blur border-b border-cream/10">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <Link href="/" className="font-display font-semibold">Raja Mandi Commercial <span className="text-gold">· Agra</span></Link>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-full bg-gold text-ink px-4 py-2 text-sm font-semibold">
            <Phone size={16} /> {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="text-xs text-cream/50 mb-6">
          <Link href="/" className="hover:text-gold">Home</Link> / <span>{p.navLabel}</span>
        </nav>

        <h1 data-speakable className="font-display font-bold text-3xl md:text-5xl leading-tight">{p.h1}</h1>

        <div className="mt-8 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-7 rounded-3xl overflow-hidden aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/${p.image}`} alt={p.imageAlt} className="w-full h-full object-cover" fetchPriority="high" />
          </div>
          <div className="md:col-span-5 flex flex-col justify-center rounded-3xl bg-card/60 border border-cream/10 p-6 md:p-8">
            <ul className="space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-cream/85"><Check size={18} className="text-gold mt-0.5 shrink-0" />{h}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-full bg-gold text-ink px-5 py-3 font-semibold"><Phone size={18} /> Call {PHONE_INTL}</a>
              <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 font-semibold"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </div>
        </div>

        <section data-speakable className="mt-12 max-w-3xl space-y-4 text-cream/80 leading-relaxed text-lg">
          {p.intro.map((t, i) => <p key={i}>{t}</p>)}
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">Photos</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {p.gallery.map((im) => (
              <figure key={im.src} className="rounded-2xl overflow-hidden aspect-[4/3] bg-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.src} alt={im.alt} loading="lazy" className="w-full h-full object-cover" />
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">Frequently asked questions</h2>
          <div className="space-y-3">
            {p.faqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-cream/10 bg-card/50 p-5" open>
                <summary className="font-semibold cursor-pointer">{f.q}</summary>
                <p className="mt-2 text-cream/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">More spaces in Raja Mandi, Agra</h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/${r.slug}`} className="rounded-full border border-gold/40 text-gold px-4 py-2 text-sm hover:bg-gold hover:text-ink transition-colors">{r.navLabel}</Link>
            ))}
            <Link href="/" className="rounded-full border border-cream/20 px-4 py-2 text-sm hover:border-gold">All spaces &amp; customiser</Link>
          </div>
        </section>

        <address className="mt-12 not-italic text-cream/60 text-sm">
          Trikon Complex, Raja Mandi Main Market, Agra, Uttar Pradesh 282002 · {PHONE_INTL} · rent@trikoncomplex.com
        </address>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
