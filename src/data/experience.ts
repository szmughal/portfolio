export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  bulletPoints: string[];
  accentColor?: 'cobalt' | 'emerald' | 'slate';
}

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "IT Manager (Infrastructure, Systems & Digital Operations)",
    company: "Enter and Post LLC",
    location: "Karachi, Pakistan",
    period: "July 2025 — Present",
    isCurrent: true,
    bulletPoints: [
      "Direct the complete IT function as sole authority—overseeing IT procurement, cybersecurity standards, network stability, and multi-tier end-user support for local and remote teams across time zones.",
      "Administer enterprise Google Workspace, monitor endpoints via Symantec SEPM management console, enforce SPF/DKIM/DMARC records, and maintain Mega Cloud + weekly encrypted EaseUS local backups.",
      "Engineered Statement Ops (in-house Python OCR & mathematical verification pipeline) converting multi-page scanned PDF bank statements/invoices into QuickBooks-ready Excel (.xlsx) & CSV batches—cutting monthly accounting data-entry time by 85%.",
      "Built automated agentic AI lead scrapers (Claude Code, Antigravity, ChatGPT) to discover new B2B leads for the sales team to contact via phone calls and Mailchimp campaigns, and executed On-Page SEO, Technical SEO, and AEO/GEO to rank in LLM models and receive organic leads.",
    ],
    accentColor: "emerald",
  },
  {
    id: "exp-2",
    role: "Assistant Manager – IT, Web Development & Marketing",
    company: "Enter and Post LLC",
    location: "Karachi, Pakistan",
    period: "March 2024 — June 2025",
    bulletPoints: [
      "Configured and maintained office LAN hardware, troubleshooting laptops, desktops, and network printers for uninterrupted daily operations.",
      "Built, launched, and maintain 8+ live production websites (custom static/Next.js builds and responsive WordPress/Elementor installations) with full DNS, SSL encryption, CDN caching, and mobile responsiveness.",
      "Authored targeted technical blog articles and structured content assets strengthening domain authority, and integrated GoHighLevel CRM with Meta Ads so new leads update the dashboard automatically and trigger email and SMS outreach.",
    ],
    accentColor: "cobalt",
  },
  {
    id: "exp-3",
    role: "Senior IT Executive",
    company: "Universal BrushWares",
    location: "Karachi, Pakistan",
    period: "December 2021 — March 2024",
    bulletPoints: [
      "Managed complete on-site network stack across production and office facilities utilizing Cisco switches and routers.",
      "Administered daily Odoo ERP operations across Inventory, Sales, Purchase, and Manufacturing modules with custom forms and granular access permissions.",
      "Integrated PostgreSQL with Metabase BI for live inventory turnover dashboards; administered Asterisk PABX telephony, multi-zone Hikvision IP surveillance, Shopify B2C sync, and automated 30-day Odoo snapshots.",
    ],
    accentColor: "cobalt",
  },
  {
    id: "exp-4",
    role: "IT Support Engineer (Deputed to Soneri Bank)",
    company: "BCI Pvt Ltd",
    location: "Karachi, Pakistan",
    period: "August 2021 — December 2021",
    bulletPoints: [
      "Delivered first- and second-line hardware, application, and OS support in an audit-heavy banking environment under strict SLA deadlines.",
      "Handled user access provisioning, Active Directory domain joins, network troubleshooting across branches, and regulatory compliance logging.",
    ],
    accentColor: "slate",
  },
  {
    id: "exp-5",
    role: "IT Support Engineer",
    company: "Efrotech Services",
    location: "Karachi, Pakistan",
    period: "February 2021 — August 2021",
    bulletPoints: [
      "Monitored departmental network racks, switches, and core servers including Active Directory, DNS, DHCP, firewalls, and file servers.",
      "Administered user mail accounts on MDaemon mail server and evaluated/procured departmental IT hardware.",
    ],
    accentColor: "slate",
  },
  {
    id: "exp-6",
    role: "Resident Engineer (Deputed to Standard Chartered Bank)",
    company: "Inbox Business Technologies",
    location: "Karachi, Pakistan",
    period: "August 2018 — January 2021",
    bulletPoints: [
      "Configured and deployed laptops and workstations strictly adhering to Standard Chartered Bank global security baselines.",
      "Installed and maintained Avaya IP phones and specialized banking apps; delivered field IT support for bank ATM systems across Karachi ensuring minimal downtime.",
    ],
    accentColor: "slate",
  },
];
