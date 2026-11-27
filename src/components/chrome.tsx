import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { biz, products } from "@/lib/site";

const nav = [
  { href: "/#materials", label: "Materials" },
  { href: "/sell-plastic-scrap", label: "Sell scrap" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function ResinMark({ code, short, size = 56 }: { code: string; short: string; size?: number }) {
  // Resin identification code: triangle + number + polymer abbreviation.
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" className="shrink-0">
      <path d="M28 6 L50 44 H6 Z" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" />
      <text x="28" y="37" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-mono)" }}>
        {code}
      </text>
      <text x="28" y="54" textAnchor="middle" fontSize="8" fill="currentColor" style={{ fontFamily: "var(--font-mono)" }}>
        {short}
      </text>
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="hidden border-b border-rule md:block">
        <div className="wrap flex h-8 items-center justify-between label !text-[0.7rem]">
          <span>MIDC Supa, Ahmednagar · Since {biz.since}</span>
          <span>GSTIN {biz.gstin} · {biz.hours}</span>
        </div>
      </div>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="NK Plastics home">
          <Image src={logo} alt="" className="h-10 w-auto" priority />
          <span className="hidden text-[0.95rem] font-semibold leading-tight sm:block">
            NK Plastics
            <span className="block font-mono text-[0.7rem] font-normal text-ink-2">Recycled polymers</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[0.95rem] hover:text-leaf">
              {n.label}
            </Link>
          ))}
          <a href={`tel:${biz.phone}`} className="btn border-leaf bg-leaf !py-2 text-paper hover:bg-ink hover:border-ink">
            {biz.phoneDisplay}
          </a>
        </nav>

        <details className="group relative md:hidden">
          <summary className="btn !px-3 !py-2" aria-label="Menu">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-64 border border-ink bg-paper p-2">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block border-b border-rule px-3 py-3 last:border-0">
                {n.label}
              </Link>
            ))}
            <a href={`tel:${biz.phone}`} className="btn mt-2 w-full justify-center border-leaf bg-leaf text-paper">
              Call {biz.phoneDisplay}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink bg-paper-2">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-bold [font-stretch:82%]">NK Plastics</p>
          <p className="mt-3 max-w-sm text-ink-2">
            Recycled plastic granules, grinding and scrap trading from MIDC Supa, Ahmednagar. Working with Maharashtra&rsquo;s
            processors since {biz.since}.
          </p>
          <address className="mt-6 not-italic leading-relaxed">
            {biz.street}
            <br />
            {biz.city}, {biz.region} {biz.pin}
          </address>
        </div>

        <div>
          <p className="label mb-4">Materials</p>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-leaf">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label mb-4">Contact</p>
          <ul className="space-y-2">
            <li><a href={`tel:${biz.phone}`} className="hover:text-leaf">{biz.phoneDisplay}</a></li>
            <li><a href={`https://wa.me/${biz.whatsapp}`} className="hover:text-leaf">WhatsApp</a></li>
            <li><a href={`mailto:${biz.email}`} className="hover:text-leaf">{biz.email}</a></li>
            <li className="text-ink-2">{biz.hours}</li>
            <li><Link href="/sell-plastic-scrap" className="hover:text-leaf">Sell us your scrap</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rule">
        <div className="wrap flex flex-col gap-2 py-5 text-sm text-ink-2 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} NK Plastics · GSTIN {biz.gstin}</span>
          <a href="https://www.nerdtechsoftwares.com" className="hover:text-ink">Site by NerdTech</a>
        </div>
      </div>
    </footer>
  );
}
