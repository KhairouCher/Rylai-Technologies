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
  /** The product's own mark, shown on cards and page headers. */
  logo?: string;
  /** Short facts shown as tiles under the header. */
  stats?: { value: string; label: string }[];
  /** The hero picture: a desktop screen, with a phone screen laid over its corner. */
  showcase?: { desktop: string; label: string; phone?: string };
  gallery: { src: string; caption: string; wide?: boolean }[];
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
    cover: "/images/pos-app/till/checkout.jpg",
    logo: "/images/brand/rylai-mark.png",
    stats: [
      { value: "Windows + Android", label: "Till and phone companion" },
      { value: "Offline-first", label: "Sells through a blackout" },
      { value: "FR · AR · EN", label: "Arabic read right to left" },
      { value: "Guides included", label: "User guide and manual, 3 languages" },
    ],
    showcase: {
      desktop: "/images/pos-app/till/checkout.jpg",
      label: "Rylai POS — till",
      phone: "/images/pos-app/companion-stock.png",
    },
    gallery: [
      { wide: true, src: "/images/pos-app/till/checkout.jpg", caption: "Windows till — checkout with pinned products, batch expiry dates and a one-key finish" },
      { wide: true, src: "/images/pos-app/till/product-search.jpg", caption: "Every product one keystroke away — search by name, SKU or barcode, filter by category" },
      { wide: true, src: "/images/pos-app/till/products.jpg", caption: "Product catalogue with SKU, barcode, cost and up to four price tiers" },
      { wide: true, src: "/images/pos-app/till/inventory.jpg", caption: "Inventory by location, with stock value and reorder levels" },
      { wide: true, src: "/images/pos-app/till/reports.jpg", caption: "Statistics — margin, net profit, best sellers and payment methods" },
      { wide: true, src: "/images/pos-app/till/cash-drawer.jpg", caption: "Cash drawer — opening float, expected cash and a full shift history" },
      { wide: true, src: "/images/pos-app/till/restaurant-layout.jpg", caption: "Restaurant layout — open orders and a kitchen button, same till" },
      { wide: true, src: "/images/pos-app/till/receipt-designer.jpg", caption: "Receipt designer with a live preview" },
      { src: "/images/pos-app/companion-login.png", caption: "Android companion — bilingual sign-in, Arabic RTL" },
      { src: "/images/pos-app/companion-stock.png", caption: "Android companion — live stock levels, searchable by name, code or barcode" },
      { src: "/images/pos-app/companion-adjust.png", caption: "Android companion — manual stock correction with a reason code" },
      { src: "/images/pos-app/companion-debts.png", caption: "Android companion — customer and supplier debt tracking" },
    ],
    links: [
      { label: "Build your app and see the price", href: "/products/rylai-pos/builder/en" },
      { label: "User guide — English · Français · العربية", href: "/products/rylai-pos/guide/en" },
      { label: "User guide (PDF)", href: "/downloads/Rylai-POS-Guide.pdf" },
      { label: "User manual — English (PDF)", href: "/downloads/Rylai-POS-Manual-EN.pdf" },
      { label: "Manuel d'utilisation — Français (PDF)", href: "/downloads/Rylai-POS-Manual-FR.pdf" },
      { label: "دليل المستخدم — العربية (PDF)", href: "/downloads/Rylai-POS-Manual-AR.pdf" },
    ],
    accent: "#9d174d",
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
    cover: "/images/elecmarket/store/home.jpg",
    logo: "/images/brand/elecmarket-logo.png",
    stats: [
      { value: "950+", label: "Products online" },
      { value: "58 wilayas", label: "Delivery across Algeria" },
      { value: "Cash on delivery", label: "Built for a cash-first market" },
      { value: "Web + Android", label: "Store and Google Play app" },
    ],
    showcase: {
      desktop: "/images/elecmarket/store/home.jpg",
      label: "elecmarket-dz.com",
      phone: "/images/elecmarket/store/mobile-home.jpg",
    },
    gallery: [
      { wide: true, src: "/images/elecmarket/store/home.jpg", caption: "Home — category tree, brand carousel and new arrivals" },
      { wide: true, src: "/images/elecmarket/store/category.jpg", caption: "Category listing with price filter, stock status and quick add to cart" },
      { wide: true, src: "/images/elecmarket/store/product.jpg", caption: "Product page — price, stock, delivery to 58 wilayas and a datasheet download" },
      { wide: true, src: "/images/elecmarket/store/brands.jpg", caption: "Brands directory" },
      { src: "/images/elecmarket/store/mobile-home.jpg", caption: "On a phone — the same store, with the Android app promoted at the top" },
    ],
    links: [{ label: "Visit the live store", href: "https://elecmarket-dz.com" }],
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
