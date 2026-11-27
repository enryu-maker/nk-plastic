import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResinMark } from "@/components/chrome";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE, biz, products, jsonLd } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} | NK Plastics`, description: p.description, url: `/products/${p.slug}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  const related = products.filter((x) => x.slug !== p.slug && (x.short === p.short || x.kind === p.kind)).slice(0, 3);
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Materials", item: `${SITE}/#materials` },
      { "@type": "ListItem", position: 3, name: p.name, item: `${SITE}/products/${p.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />

      <div className="wrap pt-8">
        <nav aria-label="Breadcrumb" className="label">
          <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/#materials" className="hover:text-ink">Materials</Link> /{" "}
          <span aria-current="page" className="text-ink">{p.short} {p.kind.toLowerCase()}</span>
        </nav>
      </div>

      <section className="wrap grid gap-10 pt-8 pb-14 md:grid-cols-12 md:pt-12">
        <div className="md:col-span-7">
          <div className="flex items-center gap-4 text-leaf">
            <ResinMark code={p.code} short={p.short} size={64} />
            <span className="label !text-leaf">Resin code {p.code} · {p.kind}</span>
          </div>
          <h1 className="mt-6 text-5xl md:text-6xl">{p.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-2">{p.intro}</p>
          <p className="mt-4 max-w-2xl text-ink-2">
            Supplied from our unit at MIDC Supa, {biz.city}, with a GST invoice on every load.
          </p>
        </div>

        <dl className="self-start border-t border-ink md:col-span-4 md:col-start-9">
          {[
            ["Polymer", p.short],
            ["Form", p.kind === "Granules" ? "Extruded granules" : "Ground flakes"],
            ["Made from", p.source],
            ["Sample", "Available on request"],
            ["Despatch", "MIDC Supa, Ahilyanagar"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-rule py-3">
              <dt className="label pt-0.5">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap">
        <div className="grid gap-10 border-t border-ink pt-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="text-3xl md:text-4xl">Where it goes</h2>
          <ul className="mt-6">
            {p.uses.map((u) => (
              <li key={u} className="flex gap-3 border-b border-rule py-3">
                <span aria-hidden className="font-mono text-leaf">—</span>
                {u}
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-3xl md:text-4xl">When you enquire, tell us</h2>
          <ol className="mt-6 space-y-3 text-ink-2">
            {[
              "What you are making and on which machine",
              "Colour you need (natural, mixed, black or specific)",
              "Grade or MFI, if you work to one",
              "Quantity per month and your delivery location",
            ].map((t, i) => (
              <li key={t} className="flex gap-3">
                <span className="font-mono text-ink">{i + 1}.</span>
                {t}
              </li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <h2 className="mb-6 text-3xl md:text-4xl">Ask for a price</h2>
          <EnquiryForm material={p.name} />
        </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap pt-20">
          <h2 className="label">Related materials</h2>
          <ul className="mt-4 grid border-t border-ink sm:grid-cols-3">
            {related.map((r, i) => (
              <li key={r.slug} className={i ? "border-t border-rule sm:border-t-0 sm:border-l" : ""}>
                <Link href={`/products/${r.slug}`} className="flex items-center gap-4 p-5 hover:bg-paper-2">
                  <span className="text-leaf"><ResinMark code={r.code} short={r.short} size={40} /></span>
                  <span className="font-semibold">{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
