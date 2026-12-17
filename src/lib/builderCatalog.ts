// The Rylai POS app builder: what can be added to the core app, and what each
// piece costs.
//
// Prices are copied from the POS licence tool's price list (License Admin,
// %LOCALAPPDATA%\PosLicenseAdmin\pricing.json), as saved on 2026-12-17. When the
// list changes, edit `CORE_PRICE` and the `price` of each feature here and the
// builder page follows. Amounts are in DA; a price of 0 is shown as "Free"
// (optional, no charge); a feature with `yearly: true` is a renewing
// subscription, the rest are bought once.
//
// Keys match the feature keys in the POS repository's licence tool
// (tools/LicenseAdmin/KnownFeatures.cs). The one-client "location profit
// split" is deliberately not listed: it is not sold to the public.

import type { GuideLang } from "./posGuide";

export const CORE_PRICE = 15000;

export type BuilderFeature = {
  key: string;
  price: number;
  yearly?: boolean;
  name: Record<GuideLang, string>;
};

export type BuilderGroup = {
  id: string;
  title: Record<GuideLang, string>;
  features: BuilderFeature[];
};

export const builderGroups: BuilderGroup[] = [
  {
    id: "screens",
    title: { en: "Screens", fr: "Écrans", ar: "الشاشات" },
    features: [
      { key: "cashDrawer", price: 500, name: { en: "Cash drawer", fr: "Tiroir-caisse", ar: "صندوق النقود" } },
      { key: "cashShifts", price: 500, name: { en: "Cash drawer shifts (counted open and close)", fr: "Services de caisse (ouverture et clôture avec comptage)", ar: "ورديات الصندوق (فتح وإغلاق مع العدّ)" } },
      { key: "expenses", price: 1000, name: { en: "Expenses", fr: "Charges", ar: "المصاريف" } },
      { key: "purchasing", price: 0, name: { en: "Purchasing", fr: "Achats", ar: "المشتريات" } },
      { key: "partners", price: 1000, name: { en: "Partners", fr: "Associés", ar: "الشركاء" } },
      { key: "formalDocuments", price: 1000, name: { en: "Formal documents", fr: "Documents officiels", ar: "المستندات الرسمية" } },
      { key: "batchTracking", price: 2000, name: { en: "Batch and expiry tracking", fr: "Suivi des lots et péremptions", ar: "تتبّع الألواط والصلاحية" } },
    ],
  },
  {
    id: "reports",
    title: { en: "Reports and data", fr: "Rapports et données", ar: "التقارير والبيانات" },
    features: [
      { key: "closingReports", price: 0, name: { en: "Daily and monthly closing reports", fr: "Rapports de clôture journaliers et mensuels", ar: "تقارير الإقفال اليومية والشهرية" } },
      { key: "advancedReports", price: 500, name: { en: "Advanced reports", fr: "Rapports avancés", ar: "التقارير المتقدمة" } },
      { key: "exports", price: 0, name: { en: "Spreadsheet and PDF exports", fr: "Exports tableur et PDF", ar: "التصدير إلى جدول بيانات وPDF" } },
      { key: "bulkImport", price: 0, name: { en: "Bulk product import", fr: "Import de produits en masse", ar: "استيراد المنتجات دفعة واحدة" } },
      { key: "stockAsOfDate", price: 1000, name: { en: "Stock on any past date", fr: "Stock à une date passée", ar: "المخزون في أي تاريخ سابق" } },
      { key: "customBackupSchedule", price: 1000, name: { en: "Your own backup day and time", fr: "Jour et heure de sauvegarde personnalisés", ar: "يوم ووقت النسخ الاحتياطي حسب اختيارك" } },
    ],
  },
  {
    id: "products",
    title: { en: "Products and pricing", fr: "Produits et prix", ar: "المنتجات والأسعار" },
    features: [
      { key: "variants", price: 1000, name: { en: "Product variants (size, colour…)", fr: "Variantes de produit (taille, couleur…)", ar: "متغيّرات المنتج (المقاس، اللون…)" } },
      { key: "bundles", price: 0, name: { en: "Bundles", fr: "Lots-kits", ar: "الأطقم" } },
      { key: "measuredSellBy", price: 500, name: { en: "Selling by weight, length or volume", fr: "Vente au poids, à la longueur ou au volume", ar: "البيع بالوزن أو الطول أو الحجم" } },
      { key: "pricingTiers", price: 500, name: { en: "Several price levels", fr: "Plusieurs niveaux de prix", ar: "مستويات أسعار متعددة" } },
      { key: "productPhotos", price: 500, name: { en: "Product photos", fr: "Photos de produits", ar: "صور المنتجات" } },
      { key: "labelPrinting", price: 1000, name: { en: "Label printing", fr: "Impression d'étiquettes", ar: "طباعة الملصقات" } },
      { key: "categories", price: 500, name: { en: "Categories", fr: "Catégories", ar: "الأقسام" } },
      { key: "extraBarcodes", price: 0, name: { en: "Several barcodes per product", fr: "Plusieurs codes-barres par produit", ar: "عدة رموز شريطية لكل منتج" } },
      { key: "shopLogo", price: 0, name: { en: "Shop logo on receipts", fr: "Logo du magasin sur les tickets", ar: "شعار المتجر على الإيصالات" } },
    ],
  },
  {
    id: "stockPeople",
    title: { en: "Stock and people", fr: "Stock et personnes", ar: "المخزون والأشخاص" },
    features: [
      { key: "extraLocations", price: 1000, name: { en: "Multiple locations", fr: "Plusieurs emplacements", ar: "عدة مواقع" } },
      { key: "reorderAlerts", price: 0, name: { en: "Reorder and expiry alerts", fr: "Alertes de réapprovisionnement et de péremption", ar: "تنبيهات إعادة الطلب والصلاحية" } },
      { key: "businessCustomers", price: 1000, name: { en: "Business customers", fr: "Clients professionnels", ar: "الزبائن المهنيون" } },
      { key: "loyaltyScheme", price: 2000, name: { en: "Loyalty points", fr: "Points de fidélité", ar: "نقاط الولاء" } },
      { key: "customerPriceHistory", price: 500, name: { en: "Customer price history", fr: "Historique des prix par client", ar: "سجل أسعار الزبون" } },
      { key: "supplierCustomerLinking", price: 0, name: { en: "Link a supplier to a customer", fr: "Lier un fournisseur à un client", ar: "ربط مورّد بزبون" } },
      { key: "customRoles", price: 500, name: { en: "Custom roles and permissions", fr: "Rôles et permissions personnalisés", ar: "أدوار وصلاحيات مخصصة" } },
      { key: "scheduledPickup", price: 500, name: { en: "Scheduled pickup", fr: "Retrait programmé", ar: "الاستلام المجدول" } },
      { key: "customTheme", price: 0, name: { en: "Light and dark theme", fr: "Thème clair et sombre", ar: "المظهر الفاتح والداكن" } },
    ],
  },
  {
    id: "devices",
    title: { en: "Devices and connection", fr: "Appareils et connexion", ar: "الأجهزة والاتصال" },
    features: [
      { key: "hubPairing", price: 2000, name: { en: "Second till on the same network", fr: "Deuxième caisse sur le même réseau", ar: "صندوق ثانٍ على نفس الشبكة" } },
      { key: "companion", price: 10000, yearly: true, name: { en: "Companion phone app", fr: "Application mobile Companion", ar: "تطبيق Companion للهاتف" } },
      { key: "cloudSync", price: 5000, yearly: true, name: { en: "Cloud relay", fr: "Relais cloud", ar: "الوسيط السحابي" } },
    ],
  },
];

export type BuilderText = {
  kicker: string;
  title: string;
  lead: string;
  core: string;
  coreNote: string;
  coreIncludes: string;
  selected: (n: number) => string;
  oncePaid: string;
  perYear: string;
  total: string;
  yearlyTag: string;
  free: string;
  selectAll: string;
  clear: string;
  request: string;
  quoteSubject: string;
  quoteIntro: string;
  note: string;
  guide: string;
  currency: string;
  back: string;
};

export const builderText: Record<GuideLang, BuilderText> = {
  en: {
    kicker: "BUILD YOUR APP",
    title: "Choose what your shop needs",
    lead: "Start from the core app, then add only the capabilities you will use. The total updates as you choose.",
    core: "Core app",
    coreNote: "Always included",
    coreIncludes:
      "Checkout and returns, products and prices, stock counts, customers and debts, staff and roles, audit log, basic reports, backups, three languages, receipt printing.",
    selected: (n) => (n === 1 ? "1 add-on" : `${n} add-ons`),
    oncePaid: "Paid once",
    perYear: "Per year",
    total: "Total today",
    yearlyTag: "per year",
    free: "Free",
    selectAll: "Select all",
    clear: "Clear",
    request: "Request this quote",
    quoteSubject: "Rylai POS — quote request",
    quoteIntro: "Hello, I would like a quote for Rylai POS with these add-ons:",
    note: "Prices are indicative; the final quote is confirmed by Rylai Technologies.",
    guide: "See every feature in the guide",
    currency: "DA",
    back: "Rylai POS",
  },
  fr: {
    kicker: "COMPOSEZ VOTRE APPLICATION",
    title: "Choisissez ce dont votre magasin a besoin",
    lead: "Partez de l'application de base, puis ajoutez seulement les capacités que vous utiliserez. Le total se met à jour au fil de vos choix.",
    core: "Application de base",
    coreNote: "Toujours incluse",
    coreIncludes:
      "Caisse et retours, produits et prix, comptages de stock, clients et dettes, personnel et rôles, journal d'audit, rapports de base, sauvegardes, trois langues, impression des tickets.",
    selected: (n) => (n <= 1 ? `${n} option` : `${n} options`),
    oncePaid: "Paiement unique",
    perYear: "Par an",
    total: "Total aujourd'hui",
    yearlyTag: "par an",
    free: "Gratuit",
    selectAll: "Tout sélectionner",
    clear: "Effacer",
    request: "Demander ce devis",
    quoteSubject: "Rylai POS — demande de devis",
    quoteIntro: "Bonjour, je souhaite un devis pour Rylai POS avec ces options :",
    note: "Les prix sont indicatifs ; le devis final est confirmé par Rylai Technologies.",
    guide: "Voir toutes les fonctions dans le guide",
    currency: "DA",
    back: "Rylai POS",
  },
  ar: {
    kicker: "ابنِ تطبيقك",
    title: "اختر ما يحتاجه متجرك",
    lead: "ابدأ من التطبيق الأساسي ثم أضف فقط ما ستستخدمه. يتحدّث المجموع مع كل اختيار.",
    core: "التطبيق الأساسي",
    coreNote: "مشمول دائمًا",
    coreIncludes:
      "الدفع والإرجاع، المنتجات والأسعار، جرد المخزون، الزبائن والديون، الموظفون والأدوار، سجل التدقيق، التقارير الأساسية، النسخ الاحتياطي، ثلاث لغات، طباعة الوصولات.",
    selected: (n) => (n === 1 ? "إضافة واحدة" : `${n} إضافات`),
    oncePaid: "دفعة واحدة",
    perYear: "سنويًا",
    total: "المجموع اليوم",
    yearlyTag: "سنويًا",
    free: "مجاني",
    selectAll: "تحديد الكل",
    clear: "مسح",
    request: "اطلب عرض السعر",
    quoteSubject: "Rylai POS — طلب عرض سعر",
    quoteIntro: "مرحبًا، أودّ الحصول على عرض سعر لتطبيق Rylai POS مع هذه الإضافات:",
    note: "الأسعار إرشادية؛ ويؤكّد Rylai Technologies عرض السعر النهائي.",
    guide: "اطّلع على كل الميزات في الدليل",
    currency: "دج",
    back: "Rylai POS",
  },
};
