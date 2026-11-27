import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import factory from "@/assets/factory-actual.jpg";
import { biz } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Plastic Recycling at MIDC Supa since 2005",
  description:
    "NK Plastics has recycled industrial plastic at MIDC Supa, Tal. Parner, Ahilyanagar since 2005 — granule production, plastic grinding and scrap trading for Maharashtra's processors.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="wrap grid gap-10 pt-12 md:grid-cols-12 md:pt-16">
        <div className="md:col-span-7">
          <p className="label">About us</p>
          <h1 className="mt-5 text-5xl md:text-6xl">Recycling industrial plastic at MIDC Supa since {biz.since}</h1>
        </div>
        <div className="space-y-5 text-lg text-ink-2 md:col-span-5 md:pt-14">
          <p>
            Factories throw away plastic that other factories can use — if someone sorts it properly in between. That sorting
            is our work.
          </p>
          <p>
            We run three lines from our unit in MIDC Supa: producing LDPE, HDPE and PP granules, grinding rigid scrap into
            regrind, and trading sorted material through our storehouses.
          </p>
        </div>
      </section>

      <figure className="wrap pt-12">
        <Image
          src={factory}
          alt="NK Plastics storage sheds at MIDC Supa with bagged scrap and granules"
          sizes="(min-width: 1216px) 1152px, 100vw"
          className="aspect-[21/9] w-full border border-ink object-cover"
        />
        <figcaption className="label mt-2">Our storage sheds at MIDC Supa, Tal. Parner, Ahilyanagar</figcaption>
      </figure>

      <section className="wrap grid gap-10 pt-20 md:grid-cols-12">
        <h2 className="text-3xl md:col-span-4 md:text-4xl">Business details</h2>
        <dl className="border-t border-ink md:col-span-7 md:col-start-6">
          {[
            ["Trade name", biz.name],
            ["Established", String(biz.since)],
            ["GSTIN", biz.gstin],
            ["District", "Ahilyanagar (formerly Ahmednagar)"],
            ["State", "Maharashtra (code 27)"],
            ["Address", `${biz.street}, ${biz.city}, ${biz.region} ${biz.pin}`],
            ["Hours", biz.hours],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-rule py-4">
              <dt className="label pt-0.5">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pt-20">
        <div className="flex flex-col justify-between gap-6 border border-ink p-6 md:flex-row md:items-center md:p-10">
          <p className="max-w-xl text-2xl font-semibold">Want to see the material before you order? Come and visit, or ask for a sample.</p>
          <Link href="/contact" className="btn border-leaf bg-leaf text-paper hover:border-ink hover:bg-ink">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
