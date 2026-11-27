import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap py-24 md:py-32">
      <p className="label">Error 404</p>
      <h1 className="mt-5 text-5xl md:text-6xl">This page isn&rsquo;t here.</h1>
      <p className="mt-6 max-w-xl text-lg text-ink-2">It may have moved when we rebuilt the site. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn border-leaf bg-leaf text-paper hover:border-ink hover:bg-ink">Home</Link>
        <Link href="/#materials" className="btn hover:bg-ink hover:text-paper">Materials</Link>
        <Link href="/contact" className="btn hover:bg-ink hover:text-paper">Contact</Link>
      </div>
    </section>
  );
}
