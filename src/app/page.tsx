import Link from "next/link";
import Image from "next/image";
import factory from "@/assets/factory-actual.jpg";
import { ResinMark } from "@/components/chrome";
import { biz, products } from "@/lib/site";

const steps = [
  ["Buying", "We buy sorted and mixed industrial scrap from factories, traders and kabadi networks."],
  ["Sorting", "Every load is sorted by polymer and colour in our sheds before it goes near a machine."],
  ["Grinding", "Rigid scrap is ground into flakes. Some is sold as regrind, the rest moves on to extrusion."],
  ["Granulation", "Flakes and film are melted, filtered and cut into uniform granules."],
  ["Checking", "Each batch is checked before bagging, so the next one runs the same on your line."],
  ["Dispatch", "Packed in bags and loaded at our MIDC Supa unit for delivery to your factory."],
];

const faqs = [
  [
    "Which plastics do you buy as scrap?",
    "LDPE film and bags, rigid HDPE (drums, cans, crates), PP articles and moulding rejects, and ABS housings. Send a photo and rough weight on WhatsApp and we will tell you if we can take it.",
  ],
  [
    "How is scrap priced?",
    "By polymer, colour, how clean and well-sorted it is, and the market rate that week. We quote after seeing photos or a sample, and settle on the weight recorded at our unit.",
  ],
  [
    "Can I get a sample before a bulk order?",
    "Yes. Tell us the material, colour and what you are making, and we will arrange a sample so you can run it on your machine first.",
  ],
  [
    "Do you give GST invoices?",
    `Yes. NK Plastics is GST-registered in Maharashtra (GSTIN ${biz.gstin}) and every sale is invoiced.`,
  ],
  [
    "Can I visit the unit?",
    `You are welcome to. We are at ${biz.street}, ${biz.city}. Open ${biz.hours}. Please call ahead so someone is free to show you around.`,
  ],
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="wrap grid gap-10 pt-10 pb-14 md:grid-cols-12 md:pt-16 md:pb-20">
        <div className="md:col-span-6 md:pt-6">
          <p className="label">Recycled polymers · MIDC Supa, Ahmednagar</p>
          <h1 className="mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.4rem]">
            Recycled plastic granules and grinding, made in Ahmednagar.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-ink-2">
            We buy industrial plastic scrap, sort it, grind it and turn it into LDPE, HDPE and PP granules for moulders and
            film makers across Maharashtra. Doing it since {biz.since}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn border-leaf bg-leaf text-paper hover:border-ink hover:bg-ink">
              Ask for a price <span aria-hidden>→</span>
            </Link>
            <Link href="/sell-plastic-scrap" className="btn hover:bg-ink hover:text-paper">
              Sell us your scrap
            </Link>
          </div>
        </div>
        <figure className="md:col-span-6">
          <Image
            src={factory}
            alt="NK Plastics storage sheds and yard at MIDC Supa, Parner, with bagged material at the shed door"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] w-full border border-ink object-cover"
          />
          <figcaption className="label mt-2 flex justify-between">
            <span>Fig. 1</span>
            <span>Our sheds at MIDC Supa, Tal. Parner</span>
          </figcaption>
        </figure>
      </section>

      {/* Facts strip */}
      <section aria-label="Company facts" className="border-y border-ink">
        <dl className="wrap grid grid-cols-2 md:grid-cols-4">
          {[
            ["Established", String(biz.since)],
            ["Unit", "MIDC Supa, Parner"],
            ["Polymers", "LDPE · HDPE · PP · ABS"],
            ["GSTIN", biz.gstin],
          ].map(([k, v], i) => (
            <div
              key={k}
              className={`py-5 ${i % 2 ? "border-l border-rule pl-4" : ""} ${i > 1 ? "border-t border-rule md:border-t-0" : ""} ${i ? "md:border-l md:pl-5" : ""}`}
            >
              <dt className="label">{k}</dt>
              <dd className="mt-1 text-[0.95rem] font-semibold sm:text-base">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Materials index */}
      <section id="materials" className="wrap scroll-mt-28 pt-20 md:pt-28">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 className="text-4xl md:col-span-5 md:text-5xl">What we supply</h2>
          <p className="max-w-xl text-ink-2 md:col-span-6 md:col-start-7 md:pt-2">
            Granules for when you want material that feeds straight into your extruder or moulding machine. Regrind for when you
            blend it yourself or run your own granulation line.
          </p>
        </div>

        <ul className="mt-10 border-t border-ink">
          {products.map((p) => (
            <li key={p.slug} className="border-b border-rule">
              <Link
                href={`/products/${p.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-5 transition-colors hover:bg-paper-2 md:grid-cols-[auto_2fr_1fr_3fr_auto] md:gap-8 md:px-3"
              >
                <span className="text-leaf"><ResinMark code={p.code} short={p.short} size={48} /></span>
                <span className="text-xl font-semibold [font-stretch:85%] md:text-2xl">{p.name}</span>
                <span className="label hidden md:block">{p.kind}</span>
                <span className="hidden text-ink-2 md:block">{p.uses.slice(0, 3).join(" · ")}</span>
                <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="wrap pt-20 md:pt-28">
        <h2 className="text-4xl md:text-5xl">Three things we do</h2>
        <div className="mt-10 grid border-t border-ink md:grid-cols-3">
          {[
            ["Granule production", "We extrude recycled LDPE, HDPE and PP into granules, sorted by colour, for film blowing, moulding and pipe."],
            ["Plastic grinding", "We grind PP, HDPE and ABS scrap into clean regrind, sized for your machine or for granulation."],
            ["Scrap trading", "We buy grinding material and scrap, sort it in our storehouses and supply it on to processors who need it."],
          ].map(([t, d], i) => (
            <div key={t} className={`py-8 ${i ? "border-t border-rule md:border-t-0 md:border-l md:pl-8" : "md:pr-8"}`}>
              <p className="font-mono text-sm text-leaf">0{i + 1}</p>
              <h3 className="mt-3 text-2xl">{t}</h3>
              <p className="mt-3 text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mt-20 bg-ink py-20 text-paper md:mt-28 md:py-24">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-12">
            <h2 className="text-4xl md:col-span-6 md:text-5xl">From a scrap pile to a bag of granules</h2>
            <p className="text-paper/70 md:col-span-5 md:col-start-8 md:pt-2">
              Recycled material is only as good as the sorting behind it. This is how a load moves through our yard.
            </p>
          </div>
          <ol className="mt-12 grid gap-px border border-paper/20 bg-paper/20 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="bg-ink p-6 md:p-8">
                <span className="font-mono text-sm text-leaf-2">Step {i + 1}</span>
                <h3 className="mt-2 text-2xl">{t}</h3>
                <p className="mt-2 text-paper/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sell scrap */}
      <section className="wrap pt-20 md:pt-28">
        <div className="grid items-end gap-8 border border-ink p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-8">
            <p className="label">For factories and traders</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Plastic scrap piling up at your unit?</h2>
            <p className="mt-4 max-w-2xl text-ink-2">
              We buy LDPE, HDPE, PP and ABS scrap and moulding rejects. Send us a photo and approximate weight on WhatsApp
              and we will come back with a rate.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Link href="/sell-plastic-scrap" className="btn border-leaf bg-leaf text-paper hover:border-ink hover:bg-ink">
              How selling works
            </Link>
            <a href={`https://wa.me/${biz.whatsapp}`} className="btn hover:bg-ink hover:text-paper">
              WhatsApp photos
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap grid gap-10 pt-20 md:grid-cols-12 md:pt-28">
        <h2 className="text-4xl md:col-span-4 md:text-5xl">Questions we get asked</h2>
        <div className="border-t border-ink md:col-span-8">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-rule">
              <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold">
                {q}
                <span aria-hidden className="font-mono text-leaf transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
