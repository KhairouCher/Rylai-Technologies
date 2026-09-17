export type ItemKind = "product" | "portfolio";

export type ItemStatus = "live" | "in-development" | "prototype" | "concept";

export type CatalogItem = {
  slug: string;
  kind: ItemKind;
  name: string;
  tagline: string;
  category: string;
  status: ItemStatus;
  statusLabel: string;
  summary: string;
  description: string[];
  features: { title: string; detail: string }[];
  tech: string[];
  cover: string;
  gallery: { src: string; caption: string }[];
  links: { label: string; href: string }[];
  accent: string;
};

export const products: CatalogItem[] = [
  {
    slug: "rylai-pos",
    kind: "product",
    name: "Rylai POS",
    tagline: "Offline-first retail POS for shops that can't afford downtime",
    category: "Point of Sale",
    status: "in-development",
    statusLabel: "Phase 1 — 285 tests passing",
    summary:
      "A Windows checkout terminal paired with an Android stock companion, built for shops running on unreliable power and no internet — every sale commits locally first, stock is never an editable number, and the till still works through a blackout.",
    description: [
      "Rylai POS is a checkout terminal for small and mid-size retail shops — the kind of stores we grew up around, where the power cuts out mid-afternoon and the internet connection is a 4G dongle that may or may not have credit on it. The till is built so that never matters: no network call ever sits on the critical path of finishing a sale.",
      "Stock isn't a number you edit — it's the sum of an append-only movement ledger, so the Windows till and the Android companion never fight over whose count is right. The same domain and data layer power both, tested with 219 unit tests and 66 integration tests against real SQLite rather than fakes.",
      "One binary serves supermarkets, pharmacies, spare-parts shops and clothing stores through a configurable store profile instead of separate forks — and the whole terminal is bilingual French/Arabic with right-to-left support, because that's what the counter actually needs in Algeria.",
      "Still in active development — licensing model (subscription vs. one-time, and which features sit behind which tier) isn't locked yet. Get in touch if you'd want this running at your counter.",
    ],
    features: [
      { title: "Event-sourced stock", detail: "Every stock change is a ledger row, not an overwrite — concurrent writers on till and phone never conflict." },
      { title: "Offline-first checkout", detail: "Sales, cash sessions and returns all write to local encrypted SQLite first; sync is a background conversation, not a dependency." },
      { title: "Android companion", detail: "A .NET MAUI app for stock counts and analytics on the shop floor, sharing the same domain services as the till." },
      { title: "Vertical-configurable", detail: "A store_profile capability document adapts one build to supermarket, pharmacy, spare-parts or clothing — no forks." },
      { title: "Bilingual FR/AR UI", detail: "Full right-to-left Arabic interface alongside French, matched to how Algerian shop staff actually work." },
      { title: "Role-gated & audited", detail: "Permissions enforced in the domain layer, with a written audit log and manager-override tracking on discounts." },
    ],
    tech: ["C#", ".NET 8", "WinUI 3", ".NET MAUI", "EF Core", "SQLite / SQLCipher"],
    cover: "/images/pos-app/companion-stock.png",
    gallery: [
      { src: "/images/pos-app/companion-login.png", caption: "Bilingual sign-in — Arabic RTL" },
      { src: "/images/pos-app/companion-stock.png", caption: "Live stock levels, searchable by name, code or barcode" },
      { src: "/images/pos-app/companion-adjust.png", caption: "Manual stock correction with a reason code" },
      { src: "/images/pos-app/companion-debts.png", caption: "Customer and supplier debt tracking" },
    ],
    links: [],
    accent: "#9d174d",
  },
  {
    slug: "storefront",
    kind: "product",
    name: "Rylai Storefront",
    tagline:
      "White-label e-commerce storefronts for WooCommerce — themed, not templated",
    category: "E-commerce Platform",
    status: "concept",
    statusLabel: "Concept — not yet in development",
    summary:
      "A ready-made storefront app and site that a merchant can theme to their own brand — fonts, colors, layout — and point at their existing WooCommerce store. No rebuild, no migration, licensed the same way as Rylai POS.",
    description: [
      "Working title — the name isn't final. The idea: most WooCommerce stores are stuck with whatever theme they started with, and a custom storefront build is out of reach for a small merchant. Rylai Storefront would let them pick fonts, colors and a layout preset, hook it up to their store's WooCommerce REST/Store API, and have a properly themed storefront without touching a line of code or migrating any data.",
      "The plan is one codebase with a config/theme layer — design tokens for fonts, colors and layout, gated by a license key — rather than a custom build per customer. That's the same licensing pattern as Rylai POS, and it's what keeps a one-person shop able to support many merchants at once instead of maintaining a fork per client.",
      "This is still at the idea stage — no code yet. It exists here because it's the next thing in the pipeline, not because it's ready to use.",
    ],
    features: [
      { title: "Theme, don't template", detail: "Fonts, colors and layout presets a merchant can pick without touching code or hiring a developer." },
      { title: "Points at your own store", detail: "Connects straight to an existing WooCommerce site via its REST/Store API — no data migration." },
      { title: "License-gated tiers", detail: "One codebase with a config/theme layer, same licensing pattern as Rylai POS, instead of a custom build per customer." },
    ],
    tech: ["WooCommerce REST API", "Next.js", "Configurable theme engine"],
    cover: "",
    gallery: [],
    links: [],
    accent: "#7c3aed",
  },
];

export const portfolio: CatalogItem[] = [
  {
    slug: "elecmarket",
    kind: "portfolio",
    name: "ElecMarket DZ",
    tagline: "Electronics marketplace built for Algeria's cash-first market",
    category: "E-commerce",
    status: "live",
    statusLabel: "Live",
    summary:
      "A Next.js storefront for electrical equipment — product catalog, cart, accounts and order flow — designed around the realities of shopping online in Algeria: cash on delivery, no card payments, and a companion mobile app.",
    description: [
      "ElecMarket DZ sells electrical equipment — switches, cabling, protection gear — to a market where 99% of transactions are still cash, and card payment processing isn't something a freelancer can simply plug in. The storefront is built around that constraint rather than pretending it away.",
      "Built on Next.js 16 with React 19 and the App Router, using route groups to separate the public storefront, authentication, account area and order flow into independent layouts. Product carousels, image galleries and category browsing are all built from scratch rather than a commerce template.",
      "Assets are self-hosted rather than pulled from third-party CDNs, and the whole storefront is paired with a companion mobile app promoted straight from the homepage.",
    ],
    features: [
      { title: "Full storefront flow", detail: "Product catalog, cart, checkout and order history, split across (main), (auth) and (order) route groups." },
      { title: "Account area", detail: "A dedicated authenticated section for order history and profile management." },
      { title: "Category-driven browsing", detail: "A structured category tree drives navigation and filtering across the catalog." },
      { title: "Self-hosted assets", detail: "Social icons and fonts are served locally instead of hotlinked, for load time and reliability." },
      { title: "Mobile companion", detail: "The storefront cross-promotes a Google Play companion app for on-the-go browsing." },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Swiper", "FontAwesome"],
    cover: "/images/elecmarket/promo.jpg",
    gallery: [
      { src: "/images/elecmarket/promo.jpg", caption: "Homepage hero — app cross-promotion" },
      { src: "/images/elecmarket/mid-banner.jpg", caption: "Category promotional banner" },
      { src: "/images/elecmarket/product.jpg", caption: "Product photography" },
    ],
    links: [],
    accent: "#dc2626",
  },
  {
    slug: "archpresent",
    kind: "portfolio",
    name: "ArchPresent",
    tagline: "Turns architecture PSD templates into browser-editable ones",
    category: "Internal Tool",
    status: "prototype",
    statusLabel: "Prototype",
    summary:
      "A browser-based editor that takes an architecture studio's Photoshop presentation templates and lets a non-designer swap photos, edit text and reorder layers, then export at full resolution — no Photoshop required.",
    description: [
      "Architecture studios present renders in heavily-designed Photoshop templates, but every new project means opening Photoshop again just to swap a photo or change a label. ArchPresent takes that template once — through a Python pipeline that walks the PSD's layer structure — and turns it into a JSON description an ordinary browser can render and edit.",
      "The editor is a single HTML canvas rather than a tree of DOM nodes: every layer, mask, shadow and text field is recomposited on each edit, throttled so a drag doesn't flood the render loop. Placeholder photo, plan, model, logo and text layers are the only things a user can touch — everything else in the studio's design stays locked.",
      "Export re-runs the same render function at the PSD's full resolution instead of the capped preview width, so what ships out is print-quality, not a screenshot.",
    ],
    features: [
      { title: "PSD → JSON pipeline", detail: "A Python script walks a Photoshop file's layers and emits a template.json plus extracted image assets." },
      { title: "Canvas-based editor", detail: "One recomposited <canvas>, not a DOM tree — layers, masks, shadows and text all render in a single pass." },
      { title: "Guided placeholders", detail: "Only PHOTO / PLAN / MODEL / LOGO / TEXT slots are editable; the studio's layout and branding stay fixed." },
      { title: "Full-resolution export", detail: "Export reruns the render at native PSD resolution rather than upscaling the on-screen preview." },
    ],
    tech: ["Next.js", "Canvas API", "Python", "PSD parsing"],
    cover: "",
    gallery: [],
    links: [],
    accent: "#0e7490",
  },
];

export const allItems: CatalogItem[] = [...products, ...portfolio];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getPortfolioItem(slug: string) {
  return portfolio.find((p) => p.slug === slug);
}
