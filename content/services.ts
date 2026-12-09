// Services and starting prices. Every price is a starting point; the exact quote is agreed in writing.

export type Service = {
  slug: string;
  name: string;
  short: string;
  /** Price shown big, e.g. "from RM900" or "Ask for a quote". */
  price: string;
  priceNote?: string;
  forWho: string;
  includes: string[];
  youProvide: string[];
  isNew?: boolean;
  /** Live demo on the Demo Hardware Co. site (a fictional shop githzweb built to show its services). */
  demo?: { href: string; label: string };
};

export const DEMO_SITE = "https://demo-hardware-githzweb.pages.dev";

export const SERVICES: Service[] = [
  {
    slug: "business-website",
    name: "Business website",
    short:
      "A proper website for cafés, salons, workshops and shops: what you do, your prices or menu, photos, opening hours and a map.",
    price: "from RM900",
    forWho:
      "Small businesses that only have a Facebook page or Google listing, or an old site that looks out of date on a phone.",
    includes: [
      "Up to 5 pages, built for phones first",
      "WhatsApp button on every page",
      "Menu, price list or services page",
      "Map, opening hours and Google Business Profile help",
      "Change text and photos yourself",
      "Already on Wix, Framer or WordPress? I move your content over and keep your Google ranking",
    ],
    youProvide: ["Your logo, photos and prices", "What you want customers to do (call, WhatsApp, visit)"],
    isNew: true,
  },
  {
    slug: "catalogue-websites",
    demo: { href: `${DEMO_SITE}/`, label: "Try the demo catalogue" },
    name: "Catalogue website",
    short: "Your full product list online: searchable, filterable, with a WhatsApp enquiry button on every product.",
    price: "from RM1,800",
    forWho:
      "Suppliers, distributors and shops with 100+ products who sell through WhatsApp, Shopee or Lazada and want customers to find the right item fast.",
    includes: [
      "Product catalogue with categories, search and filters",
      "A page for every product with “Ask on WhatsApp”",
      "Products imported from your Excel, PDF or old website (Wix, Framer, WordPress), with old links redirected",
      "Add and edit products yourself, no coding",
      "Contact form and basic Google setup",
    ],
    youProvide: ["Your product list (any format)", "Product photos, if you have them", "Logo and contact details"],
  },
  {
    slug: "website-care",
    demo: { href: `${DEMO_SITE}/seo-report`, label: "See a sample SEO audit" },
    name: "Google setup & monthly care",
    short:
      "I get your business showing up on Google, then keep the site online, backed up and up to date. Send me changes on WhatsApp and I make them.",
    price: "from RM350",
    priceNote: " setup + RM150/month",
    forWho:
      "Owners who want to be found on Google and want the site kept up to date without hiring an IT person.",
    includes: [
      "Google Search Console, sitemap and Google Business Profile help",
      "Proper page titles, descriptions and WhatsApp share previews",
      "Hosting, uptime checks and backups",
      "Product, price, text and photo updates (an agreed amount each month)",
      "Structured data for your products and business",
      "A short monthly report",
    ],
    youProvide: [
      "Your website address",
      "Access to your Google account (you log in, I guide)",
      "Your update requests by WhatsApp or email",
    ],
  },
  {
    slug: "ai-automation",
    demo: { href: `${DEMO_SITE}/tools`, label: "Try the automation tools" },
    name: "Automation",
    short: "Software that does the repetitive work: enquiry replies, product data clean-up, quotes and follow-ups.",
    price: "Ask for a quote",
    forWho:
      "Teams spending hours on copy-paste work: updating product lists, answering the same questions, or chasing quotes.",
    includes: [
      "WhatsApp and enquiry auto-replies",
      "Product data clean-up and bulk import (Excel/PDF → website, Shopee or Lazada)",
      "Office workflows: quotes, invoices, Google Sheets, follow-up emails",
    ],
    youProvide: ["A short walk-through of the task you want automated"],
    isNew: true,
  },
];
