import { NextRequest, NextResponse } from 'next/server';
import { personalData } from '@/data/personal';
import { skillsData } from '@/data/skills';
import { experienceData } from '@/data/experience';
import { projectsData } from '@/data/projects';
import { caseStudyData } from '@/data/caseStudy';
import { educationData } from '@/data/education';

interface ChatAction {
  label: string;
  href: string;
}

interface BotReply {
  reply: string;
  actions?: ChatAction[];
  suggestions?: string[];
}

function buildKnowledgeAnswer(rawQuery: string): BotReply {
  const q = rawQuery.toLowerCase().trim();

  // Check for specific project name or domain match first
  const matchedProject = projectsData.find(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      q.includes(p.domain.toLowerCase().replace(/\.(com|org|co\.za|vercel\.app)$/, ''))
  );

  if (matchedProject) {
    return {
      reply: `**${matchedProject.name}** (${matchedProject.domain})\n\n${matchedProject.description}\n\n• **Deliverables:** ${matchedProject.tags.join(' · ')}\n• **Live URL:** ${matchedProject.url}`,
      actions: [
        { label: `Visit ${matchedProject.domain}`, href: matchedProject.url },
        { label: 'View All 9 Projects', href: '#work' },
      ],
      suggestions: [
        'Show all 9 live websites',
        'Tell me about Statement Ops OCR',
        'How can I contact Saad?',
      ],
    };
  }

  // 1. Statement Ops / OCR / QuickBooks / Automation / Awards / Achievements / Lead Scraper
  if (
    /ocr|statement\s*ops|quickbooks|invoice|pdf|excel|reconcil|automat|python|85%|ai\s*workflow|agentic|award|achieve|scraper|lead\s*gen/.test(
      q
    )
  ) {
    return {
      reply: `**Awards & Key Achievements — Automation & Growth Engineering**\n\n• **OCR-to-Excel for Accounting (Statement Ops):** Engineered an in-house Python OCR & mathematical verification engine converting multi-page scanned PDF bank statements/invoices into QuickBooks-ready \`.xlsx\` & CSV batches—cutting monthly data-entry time by **85%**.\n• **Automated AI Lead Scraper for Sales Team:** Built agentic AI scraping pipelines (Claude Code, Antigravity, ChatGPT) to find new B2B leads for the sales team to contact via phone calls and Mailchimp email campaigns.\n• **GoHighLevel CRM + Meta Ads Integration:** Integrated GoHighLevel directly with Meta Ads so new inbound leads automatically update the live CRM dashboard and trigger automated email and SMS outreach.\n• **SEO, AEO & GEO for Organic Leads:** Implemented On-Page SEO, Technical SEO, and AEO/GEO across **8+ live production websites** to rank on Google and inside LLM models (ChatGPT, Claude, Gemini, Perplexity) for consistent organic inbound leads.`,
      actions: [
        { label: 'Inspect Statement Ops Case Study', href: '#case-study' },
        { label: 'Download Updated CV (PDF)', href: '/Saad_Zafar_Resume.pdf' },
      ],
      suggestions: [
        'Show all 9 live websites & SEO work',
        'What is Saad’s Odoo ERP experience?',
        'How can I contact Saad?',
      ],
    };
  }

  // 2. Websites / Projects / Portfolio / SEO / AEO / GEO / Social Media
  if (
    /website|project|portfolio|seo|aeo|geo|social\s*media|wordpress|nextjs|vercel|client|web\s*dev/.test(
      q
    )
  ) {
    const projectLines = projectsData
      .map((p, idx) => `${idx + 1}. **${p.name}** (${p.domain}) — *${p.tags.join(', ')}*`)
      .join('\n');

    return {
      reply: `Saad has delivered and manages **${projectsData.length} live production websites & SEO platforms** across the US, UK/SA, and Pakistan:\n\n${projectLines}\n\nEvery deployment includes full DNS/SSL hardening, mobile responsiveness, performance tuning, and targeted On-Page/Off-Page SEO, AEO/GEO, or Social Media Content.`,
      actions: [
        { label: 'Browse All 9 Projects', href: '#work' },
        { label: 'Discuss a Website or SEO Project', href: '#contact' },
      ],
      suggestions: [
        'Tell me about Best Valuation & GrowMore',
        'Tell me about Piano Keys & Janglee Painting',
        'Tell me about Statement Ops OCR',
      ],
    };
  }

  // 3. Odoo ERP / PostgreSQL / Metabase / Manufacturing
  if (/odoo|erp|postgres|metabase|inventory|manufactur|shopify|universal\s*brush/.test(q)) {
    return {
      reply: `**Odoo ERP & Business Intelligence Architecture**\n\nDuring his tenure as **Senior IT Executive at Universal BrushWares** (Dec 2021 – Mar 2024), Saad directed daily ERP and analytics operations:\n\n• **Odoo ERP Modules:** Administered Inventory, Sales, Purchase, and Manufacturing modules with custom forms and granular role-based permissions.\n• **PostgreSQL & Metabase BI:** Connected PostgreSQL directly to Metabase BI to deliver live executive inventory-turnover and production dashboards.\n• **E-Commerce & Backups:** Managed Shopify B2C sync and automated 30-day Odoo snapshot retention.`,
      actions: [
        { label: 'View Core Capabilities', href: '#skills' },
        { label: 'View Career Timeline', href: '#experience' },
      ],
      suggestions: [
        'What is his networking & Cisco experience?',
        'Tell me about his banking experience',
        'Tell me about Statement Ops OCR',
      ],
    };
  }

  // 4. Networking / Infrastructure / Cisco / Security / Backups / Cloud / Google Workspace
  if (
    /cisco|ccna|network|infra|linux|active\s*directory|security|cyber|symantec|backup|mega|easeus|google\s*workspace|dmarc|spf|dkim|pabx|asterisk|avaya|firewall|vpn/.test(
      q
    )
  ) {
    return {
      reply: `**Enterprise Infrastructure, Networking & Cybersecurity (99.9% SLA)**\n\nSaad brings **8+ years** of hands-on infrastructure and security governance:\n\n• **Networking & OS:** Cisco routing & switching (CCNA curriculum), VLAN segmentation, rack/patch-panel cabling, Linux servers, Active Directory domains, DNS/DHCP, and remote VPNs.\n• **Endpoint & Email Security:** Symantec Endpoint Protection console governance and strict SPF, DKIM, and DMARC authentication.\n• **3-2-1 Hybrid Disaster Recovery:** Cloud backups via Mega Cloud paired with weekly encrypted local mirrors using EaseUS Todo Backup.\n• **Cloud & Telephony:** Enterprise Google Workspace administration, MDaemon mail servers, Asterisk PABX, Avaya IP phones, and Hikvision IP surveillance.`,
      actions: [
        { label: 'Explore Infrastructure Skills', href: '#skills' },
        { label: 'Contact Saad for IT Leadership', href: '#contact' },
      ],
      suggestions: [
        'Tell me about his banking experience',
        'Tell me about Statement Ops OCR',
        'Show all 9 live websites',
      ],
    };
  }

  // 5. Banking / Standard Chartered / Soneri Bank / Experience / Career
  if (
    /bank|standard\s*chartered|soneri|experience|career|work\s*history|job|role|enter\s*and\s*post|efrotech/.test(
      q
    )
  ) {
    const roles = experienceData
      .map((e) => `• **${e.role}** — *${e.company}* (${e.period})`)
      .join('\n');

    return {
      reply: `**8+ Years of Enterprise & Tier-1 Banking IT Experience**\n\n${roles}\n\nSaad currently serves as **IT Manager at Enter and Post LLC**, directing complete IT infrastructure, cybersecurity, Google Workspace, in-house OCR automation, and production web systems. Earlier, he delivered SLA-bound enterprise support inside **Standard Chartered Bank** (workstations, Avaya IP telephony, and field ATM systems) and **Soneri Bank** (Active Directory, branch network troubleshooting, and audit compliance).`,
      actions: [
        { label: 'View Full Experience Timeline', href: '#experience' },
        { label: 'Get in Touch', href: '#contact' },
      ],
      suggestions: [
        'Tell me about Statement Ops OCR',
        'What are his degrees & certifications?',
        'How can I contact Saad?',
      ],
    };
  }

  // 6. Education / Degrees / Certifications / University
  if (/educat|degree|university|mcs|bsc|master|bachelor|certif|study|qualification|language/.test(q)) {
    const eduList = educationData
      .map((ed) => `• **${ed.title}** — *${ed.institution}* (${ed.badge}): ${ed.description}`)
      .join('\n');

    return {
      reply: `**Academic Credentials & Technical Training**\n\n${eduList}`,
      actions: [{ label: 'View Credentials Section', href: '#credentials' }],
      suggestions: [
        'Tell me about his IT Manager role',
        'Tell me about Statement Ops OCR',
        'How can I contact Saad?',
      ],
    };
  }

  // 7. Contact / Hire / Email / Phone / Location / Availability / Resume
  if (
    /contact|hire|hiring|email|phone|call|whatsapp|linkedin|github|locat|karachi|available|availability|freelance|consult|advisory|resume|cv/.test(
      q
    )
  ) {
    return {
      reply: `**Available for Enterprise IT Leadership, Systems Advisory & Automation Projects**\n\nYou can reach **Saad Zafar** directly through any of the following channels:\n\n• **Email:** ${personalData.email}\n• **Phone / WhatsApp:** ${personalData.phone}\n• **Location:** ${personalData.coordinates} (Global Remote Ready)\n• **Resume (PDF):** https://szmughal.vercel.app/Saad_Zafar_Resume.pdf\n• **LinkedIn:** ${personalData.linkedin}\n• **GitHub:** ${personalData.github}\n\nOr use the contact form right on this page to send a direct message.`,
      actions: [
        { label: 'Download CV (PDF)', href: '/Saad_Zafar_Resume.pdf' },
        { label: 'Open Contact Form', href: '#contact' },
        { label: 'LinkedIn Profile', href: personalData.linkedin },
      ],
      suggestions: [
        'Tell me about Statement Ops OCR',
        'Show all 9 live websites',
        'Enterprise IT & banking experience',
      ],
    };
  }

  // Default comprehensive overview (Who is Saad / Greeting / General inquiry)
  const skillNames = skillsData.map((s) => s.title).join(' · ');
  return {
    reply: `Hi! I'm **Saad Zafar's AI Portfolio Assistant**.\n\n**Saad Zafar** is a hands-on **${personalData.title}** based in ${personalData.location} with **8+ years** of experience across **Enter and Post LLC**, **Universal BrushWares**, **Soneri Bank**, and **Standard Chartered Bank**.\n\n• **Core Reliability:** 99.9% uptime across Cisco networks, Linux, Active Directory, Odoo ERP, and Google Workspace.\n• **In-House OCR Automation:** Creator of **Statement Ops**, cutting QuickBooks PDF/bank-statement data entry time by **85%**.\n• **Web & SEO Architecture:** Delivered **${projectsData.length} live websites** with technical SEO, AEO/GEO, and social media content.\n• **Capabilities:** ${skillNames}.\n\nWhat would you like to explore?`,
    actions: [
      { label: 'Explore 9 Live Websites', href: '#work' },
      { label: 'Statement Ops Case Study', href: '#case-study' },
      { label: 'Contact Saad', href: '#contact' },
    ],
    suggestions: [
      'Tell me about Statement Ops OCR',
      'Show all 9 live websites & SEO work',
      'Enterprise IT & banking experience',
      'How can I hire or contact Saad?',
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === 'string' ? body.message.slice(0, 800) : '';

    if (!message.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const result = buildKnowledgeAnswer(message);
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        reply:
          'I can help you explore Saad Zafar’s enterprise IT experience, Statement Ops OCR engine, 9 live websites, or contact details. Ask me anything below!',
        actions: [{ label: 'Contact Saad', href: '#contact' }],
      },
      { status: 200 }
    );
  }
}
