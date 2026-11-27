import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { biz } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — MIDC Supa, Ahilyanagar",
  description: `Call ${biz.phoneDisplay} or WhatsApp NK Plastics for recycled granule and grinding prices. Unit at ${biz.street}, ${biz.city} ${biz.pin}.`,
  alternates: { canonical: "/contact" },
};

const link = "underline-offset-2 hover:underline";

export default function Contact() {
  const rows: [string, React.ReactNode][] = [
    ["Phone", <a href={`tel:${biz.phone}`} className={link}>{biz.phoneDisplay}</a>],
    ["WhatsApp", <a href={`https://wa.me/${biz.whatsapp}`} className={link}>{biz.phoneDisplay}</a>],
    ["Email", <a href={`mailto:${biz.email}`} className={link}>{biz.email}</a>],
    ["Hours", biz.hours],
    [
      "Unit",
      <address className="not-italic">
        {biz.street}
        <br />
        {biz.city}, {biz.region} {biz.pin}
        <br />
        <a href={biz.mapUrl} className="mt-1 inline-block text-leaf underline underline-offset-2">Open in Google Maps ↗</a>
      </address>,
    ],
  ];

  return (
    <section className="wrap grid gap-12 pt-12 md:grid-cols-12 md:pt-16">
      <div className="md:col-span-5">
        <p className="label">Contact</p>
        <h1 className="mt-5 text-5xl md:text-6xl">Talk to us about material or scrap</h1>
        <p className="mt-6 text-lg text-ink-2">The fastest way is a call or a WhatsApp message during working hours.</p>

        <dl className="mt-10 border-t border-ink">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-4">
              <dt className="label pt-0.5">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="md:col-span-6 md:col-start-7 md:pt-6">
        <EnquiryForm />
      </div>
    </section>
  );
}
