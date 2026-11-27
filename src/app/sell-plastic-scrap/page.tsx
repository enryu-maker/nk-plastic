import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { biz } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell Plastic Scrap in Ahilyanagar — LDPE, HDPE, PP & ABS",
  description:
    "NK Plastics buys industrial plastic scrap and moulding rejects — LDPE film, HDPE, PP and ABS — at MIDC Supa, Ahilyanagar. Send photos on WhatsApp for a rate.",
  alternates: { canonical: "/sell-plastic-scrap" },
};

const buy = [
  ["LDPE", "Film offcuts, liners, shrink and stretch film, bag scrap"],
  ["HDPE", "Drums, cans, crates, pipe offcuts, blow-moulding rejects"],
  ["PP", "Moulding rejects, runners, woven sacks, rigid PP articles"],
  ["ABS", "Appliance and electrical housings, moulding rejects"],
];

const how = [
  ["Send photos", "WhatsApp a few photos of the material and a rough weight or truckload size."],
  ["Get a rate", "We quote based on polymer, colour, cleanliness and that week's market."],
  ["Load is weighed", "Material is weighed at our unit in MIDC Supa. Pickup can be discussed for regular loads."],
  ["Get paid", "Payment is settled on the recorded weight, with proper paperwork."],
];

export default function SellScrap() {
  return (
    <>
      <section className="wrap grid gap-10 pt-12 pb-14 md:grid-cols-12 md:pt-16">
        <div className="md:col-span-7">
          <p className="label">Scrap buying · MIDC Supa, {biz.city}</p>
          <h1 className="mt-5 text-5xl md:text-6xl">Sell your plastic scrap to NK Plastics</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-2">
            Running a factory, moulding unit or scrap business with plastic waste to clear? If it is LDPE, HDPE, PP or ABS and
            reasonably sorted, we will most likely take it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${biz.whatsapp}?text=${encodeURIComponent("I have plastic scrap to sell.")}`} className="btn border-leaf bg-leaf text-paper hover:border-ink hover:bg-ink">
              WhatsApp photos
            </a>
            <a href={`tel:${biz.phone}`} className="btn hover:bg-ink hover:text-paper">Call {biz.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="grid gap-12 border-t border-ink pt-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl md:text-4xl">What we buy</h2>
          <dl className="mt-6 border-t border-rule">
            {buy.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-rule py-4">
                <dt className="font-mono font-medium text-leaf">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-ink-2">Not on the list? Send a photo anyway — we will tell you straight if we can use it.</p>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl">How it works</h2>
          <ol className="mt-6 border-t border-rule">
            {how.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-rule py-4">
                <span className="font-mono text-leaf">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <strong className="font-semibold">{t}.</strong> <span className="text-ink-2">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-3xl md:text-4xl">Tell us what you have</h2>
          <p className="mt-4 text-ink-2">
            Better-sorted scrap gets a better rate. Keeping polymers and colours separate is the single biggest thing that
            moves the price.
          </p>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <EnquiryForm intent="sell" />
        </div>
      </section>
    </>
  );
}
