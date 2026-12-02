export interface StackFamily {
  id: string;
  label: string;
}

export interface StackElement {
  symbol: string;
  name: string;
  family: string;
  note: string;
}

// Families ordered from lightest to darkest tile tone.
export const stackFamilies: StackFamily[] = [
  { id: 'network', label: 'Networking' },
  { id: 'systems', label: 'Systems' },
  { id: 'erp', label: 'ERP & Data' },
  { id: 'security', label: 'Security & DR' },
  { id: 'comms', label: 'Cloud & Comms' },
  { id: 'automation', label: 'Automation' },
  { id: 'web', label: 'Web & SEO' },
];

export const stackElements: StackElement[] = [
  { symbol: 'Cs', name: 'Cisco IOS', family: 'network', note: 'Routers and switches across production and office sites.' },
  { symbol: 'Vl', name: 'VLANs', family: 'network', note: 'Segmentation and IPv4/IPv6 subnetting (CCNA curriculum).' },
  { symbol: 'Ln', name: 'LAN & Racks', family: 'network', note: 'Patch panels, rack cabling and office LAN hardware.' },
  { symbol: 'Vp', name: 'VPN', family: 'network', note: 'Remote access for local and remote staff.' },
  { symbol: 'Fw', name: 'Firewalls', family: 'network', note: 'Perimeter monitoring in banking and corporate networks.' },
  { symbol: 'Dn', name: 'DNS / DHCP', family: 'network', note: 'Core network services and domain records.' },

  { symbol: 'Ad', name: 'Active Directory', family: 'systems', note: 'Domain joins, access provisioning and policies.' },
  { symbol: 'Lx', name: 'Linux', family: 'systems', note: 'Server administration and maintenance.' },
  { symbol: 'Fs', name: 'File Servers', family: 'systems', note: 'Departmental storage and shares.' },
  { symbol: 'Ep', name: 'Endpoints', family: 'systems', note: 'Laptops and workstations to bank security baselines.' },

  { symbol: 'Od', name: 'Odoo ERP', family: 'erp', note: 'Inventory, Sales, Purchase and Manufacturing modules.' },
  { symbol: 'Pg', name: 'PostgreSQL', family: 'erp', note: 'Odoo database tuning and 30-day snapshots.' },
  { symbol: 'Mb', name: 'Metabase', family: 'erp', note: 'Live inventory-turnover BI dashboards.' },
  { symbol: 'Sf', name: 'Shopify', family: 'erp', note: 'B2C storefront synced with Odoo.' },
  { symbol: 'Qb', name: 'QuickBooks', family: 'erp', note: 'Import-ready batches from Statement Ops.' },

  { symbol: 'Sy', name: 'Symantec SEPM', family: 'security', note: 'Endpoint protection console governance.' },
  { symbol: 'Dm', name: 'SPF / DKIM / DMARC', family: 'security', note: 'Domain email authentication.' },
  { symbol: 'Mg', name: 'Mega Cloud', family: 'security', note: 'Off-site cloud backup tier.' },
  { symbol: 'Eu', name: 'EaseUS', family: 'security', note: 'Weekly encrypted local backup mirrors.' },
  { symbol: 'Hk', name: 'Hikvision', family: 'security', note: 'Multi-zone IP surveillance.' },

  { symbol: 'Gw', name: 'Google Workspace', family: 'comms', note: 'Enterprise tenant administration.' },
  { symbol: 'Md', name: 'MDaemon', family: 'comms', note: 'Mail server and user accounts.' },
  { symbol: 'As', name: 'Asterisk PABX', family: 'comms', note: 'Office telephony system.' },
  { symbol: 'Av', name: 'Avaya IP', family: 'comms', note: 'IP phones in banking environments.' },
  { symbol: 'Zt', name: 'Zoom / Teams', family: 'comms', note: 'Collaboration for local and remote staff.' },

  { symbol: 'Py', name: 'Python', family: 'automation', note: 'OCR pipeline and scraping scripts.' },
  { symbol: 'Oc', name: 'OCR', family: 'automation', note: 'Multi-page statements to validated rows.' },
  { symbol: 'Cc', name: 'Claude Code', family: 'automation', note: 'Agentic build and scraping workflows.' },
  { symbol: 'Gp', name: 'ChatGPT', family: 'automation', note: 'Content and CRM automation.' },
  { symbol: 'Mc', name: 'Mailchimp', family: 'automation', note: 'Email campaigns for AI-scraped sales leads.' },

  { symbol: 'Wp', name: 'WordPress', family: 'web', note: 'Elementor production sites (8+ live).' },
  { symbol: 'Nx', name: 'Next.js', family: 'web', note: 'Custom static and React deployments.' },
  { symbol: 'Ss', name: 'DNS / SSL / CDN', family: 'web', note: 'Hardened, cached deployments.' },
  { symbol: 'Se', name: 'SEO', family: 'web', note: 'On-Page SEO & Technical SEO.' },
  { symbol: 'Ae', name: 'AEO / GEO', family: 'web', note: 'LLM ranking for organic leads.' },
  { symbol: 'Gh', name: 'GoHighLevel', family: 'web', note: 'Meta Ads integration: live lead dashboard + email & SMS outreach.' },
];
