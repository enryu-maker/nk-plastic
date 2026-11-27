"use client";

import { biz, products } from "@/lib/site";

const field =
  "mt-1.5 block w-full rounded-[2px] border border-rule bg-paper px-3 py-2.5 text-ink placeholder:text-ink-2/60 focus:border-ink focus:outline-none";

// ponytail: no backend — sends the enquiry as a prefilled WhatsApp message.
// Add a form endpoint (Resend/Formspree) if leads must also land in email.
export default function EnquiryForm({
  intent = "buy",
  material = "",
}: {
  intent?: "buy" | "sell";
  material?: string;
}) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      f.get("intent") === "sell" ? "I want to SELL plastic scrap." : "I want to BUY material.",
      `Material: ${f.get("material")}`,
      `Quantity: ${f.get("qty")}`,
      `Location: ${f.get("city")}`,
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("note") ? `Note: ${f.get("note")}` : "",
    ].filter(Boolean);
    window.open(`https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="border border-ink bg-paper p-5 md:p-7">
      <fieldset>
        <legend className="label mb-3">I want to</legend>
        <div className="grid grid-cols-2 border border-rule">
          {[
            ["buy", "Buy material"],
            ["sell", "Sell scrap"],
          ].map(([v, l]) => (
            <label key={v} className="cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-leaf">
              <input type="radio" name="intent" value={v} defaultChecked={v === intent} className="sr-only" />
              <span className="block px-3 py-2.5 text-center font-medium">{l}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="label">Material</span>
          <select name="material" required defaultValue={material} className={field}>
            <option value="" disabled>Choose…</option>
            {products.map((p) => (
              <option key={p.slug}>{p.name}</option>
            ))}
            <option>Mixed / not sure</option>
          </select>
        </label>
        <label className="block">
          <span className="label">Quantity</span>
          <input name="qty" required placeholder="e.g. 5 tonnes / month" className={field} />
        </label>
        <label className="block">
          <span className="label">Your name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="label">Phone</span>
          <input name="phone" type="tel" required autoComplete="tel" placeholder="+91" pattern="[0-9+\s\-]{10,15}" className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="label">City / delivery location</span>
          <input name="city" required autoComplete="address-level2" className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="label">Anything else (optional)</span>
          <textarea name="note" rows={3} placeholder="Colour, grade, MFI, packing…" className={field} />
        </label>
      </div>

      <button type="submit" className="btn mt-6 w-full justify-center border-leaf bg-leaf text-paper hover:border-ink hover:bg-ink">
        Send on WhatsApp
      </button>
      <p className="mt-3 text-sm text-ink-2">
        Opens WhatsApp with your details filled in. Prefer to talk?{" "}
        <a href={`tel:${biz.phone}`} className="underline underline-offset-2">Call {biz.phoneDisplay}</a>.
      </p>
    </form>
  );
}
