export const customer = {
  name: "Richelle Calhoun",
  username: "richelle-calhoun",
  business: "Richelle's Bookstore",
  domain: "richellesbookstore.com",
  email: "richelle@richellesbookstore.com",
  plan: "Growth",
  planPrice: 10,
  renews: "January 1, 2027",
};

export const plans = [
  {
    name: "Starter",
    price: 5,
    sites: "5 sites",
    storage: "25 GB",
    features: ["5 websites", "25 GB storage", "Email", "Nightly backups"],
  },
  {
    name: "Growth",
    price: 10,
    sites: "10 sites",
    storage: "50 GB",
    features: [
      "10 websites",
      "50 GB storage",
      "Staging site",
      "One-click restore",
      "Automated WordPress/plugin updates",
    ],
  },
  {
    name: "Pro",
    price: 15,
    sites: "Unlimited sites",
    storage: "100 GB",
    features: [
      "Unlimited websites",
      "100 GB storage",
      "Priority support",
      "Monthly performance and uptime report",
      "Optional public uptime page",
    ],
  },
];

export const navSections = [
  {
    label: "Client area",
    links: [
      { href: "/", label: "Overview", key: "overview" },
      { href: "/services", label: "Services", key: "services" },
      { href: "/invoices", label: "Invoices", key: "invoices" },
      { href: "/support", label: "Support", key: "support" },
    ],
  },
  {
    label: "Control panel",
    links: [
      { href: "/panel", label: "Overview", key: "panel" },
      { href: "/deploy", label: "Deploy", key: "deploy" },
      { href: "/domains", label: "Domains", key: "domains" },
    ],
  },
];
