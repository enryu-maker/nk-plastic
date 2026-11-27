export const SITE = "https://www.nkplastic.in";

export const biz = {
  name: "NK Plastics",
  since: 2005,
  phone: "+917770096944",
  phoneDisplay: "+91 77700 96944",
  whatsapp: "917770096944",
  email: "contact@nkplastic.in",
  gstin: "27ALWPK8344G1ZH",
  street: "Plot No. C-79 / D-101, MIDC Supa, Tal. Parner",
  city: "Ahilyanagar",
  region: "Maharashtra",
  pin: "414301",
  hours: "Mon–Sat, 9:00 am – 6:00 pm",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=NK+Plastics+MIDC+Supa+Parner+Ahilyanagar",
};

export type Product = {
  slug: string;
  code: string; // resin identification code shown in the mark
  short: string;
  name: string;
  kind: "Granules" | "Regrind";
  title: string; // <title>
  description: string; // meta description
  intro: string;
  source: string;
  uses: string[];
};

export const products: Product[] = [
  {
    slug: "ldpe-granules",
    code: "4",
    short: "LDPE",
    name: "Recycled LDPE granules",
    kind: "Granules",
    title: "Recycled LDPE Granules Supplier, Ahilyanagar",
    description:
      "Recycled LDPE granules from NK Plastics, MIDC Supa, Ahilyanagar. Made from sorted post-industrial film scrap for blown film, liners and bags. Ask for a sample and price.",
    intro:
      "Low-density polyethylene granules made from sorted post-industrial film and bag scrap. Soft, flexible material that runs well on blown-film lines.",
    source: "LDPE film offcuts, liners and bag scrap, sorted by colour before extrusion.",
    uses: ["Blown film and liners", "Garbage and carry bags", "Agricultural film", "Low-load moulded items"],
  },
  {
    slug: "hdpe-granules",
    code: "2",
    short: "HDPE",
    name: "Recycled HDPE granules",
    kind: "Granules",
    title: "Recycled HDPE Granules Supplier, Maharashtra",
    description:
      "Recycled HDPE granules for pipe, blow moulding and crates. Supplied from our unit in MIDC Supa, Ahilyanagar, with GST invoice. Request a sample and quote.",
    intro:
      "High-density polyethylene granules from rigid HDPE scrap. Stiffer and stronger than LDPE, used where the finished part has to hold its shape.",
    source: "Rigid HDPE scrap such as drums, cans, crates and pipe offcuts.",
    uses: ["Pipes and conduits", "Blow-moulded cans and containers", "Crates, buckets and bins", "Injection-moulded parts"],
  },
  {
    slug: "pp-granules",
    code: "5",
    short: "PP",
    name: "Recycled PP granules",
    kind: "Granules",
    title: "Recycled PP Granules Supplier, Ahilyanagar",
    description:
      "Recycled polypropylene (PP) granules for injection moulding, raffia and household products. NK Plastics, MIDC Supa, Ahilyanagar. Get a quote on WhatsApp.",
    intro:
      "Polypropylene granules for moulders who need a tough, light material with good heat resistance at a lower cost than virgin resin.",
    source: "PP moulding rejects, woven-sack scrap and rigid PP articles.",
    uses: ["Injection-moulded household goods", "Buckets, mugs and crates", "Raffia and woven sacks", "Furniture and non-critical auto parts"],
  },
  {
    slug: "pp-grinding",
    code: "5",
    short: "PP",
    name: "PP grinding (regrind)",
    kind: "Regrind",
    title: "PP Grinding / PP Regrind Supplier, Maharashtra",
    description:
      "PP grinding (regrind) sorted by colour and ground to size for injection moulding and granulation. Bulk supply from MIDC Supa, Ahilyanagar.",
    intro:
      "Ground polypropylene flakes, sorted and sized for moulders who blend regrind into their feed, or for granulators.",
    source: "Rigid PP articles and moulding rejects, ground after sorting.",
    uses: ["Blending with virgin PP for moulding", "Feedstock for granulation", "Buckets, crates and furniture"],
  },
  {
    slug: "hdpe-grinding",
    code: "2",
    short: "HDPE",
    name: "HDPE grinding (regrind)",
    kind: "Regrind",
    title: "HDPE Grinding / HDPE Regrind Supplier, Maharashtra",
    description:
      "HDPE grinding (regrind) for pipe, drum and bin makers. Sorted by colour, bulk loads from NK Plastics, MIDC Supa, Ahilyanagar.",
    intro:
      "Ground HDPE flakes for pipe, drum and bin manufacturers, and for granulators who want clean, sorted feed.",
    source: "HDPE drums, cans, crates and pipe offcuts, ground after sorting.",
    uses: ["Recycled pipe", "Drums, bins and dustbins", "Feedstock for granulation"],
  },
  {
    slug: "abs-grinding",
    code: "7",
    short: "ABS",
    name: "ABS grinding (regrind)",
    kind: "Regrind",
    title: "ABS Grinding / ABS Regrind Supplier, Maharashtra",
    description:
      "ABS grinding (regrind) from electronic housings and moulding rejects, for injection moulders. Supplied from MIDC Supa, Ahilyanagar.",
    intro:
      "Ground ABS for injection moulders making rigid parts with a good surface finish. ABS carries resin code 7 (other plastics).",
    source: "ABS housings and moulding rejects, ground after sorting.",
    uses: ["Electrical and appliance housings", "Non-critical automotive trims", "Toys and general moulded parts"],
  },
];

export const jsonLd = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});
