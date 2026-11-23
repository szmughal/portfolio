import type { Metadata, Viewport } from 'next';
import { interTight, instrumentSerif, inter, jetbrainsMono } from './fonts';
import './globals.css';

const siteUrl = 'https://saadzafar.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Saad Zafar | IT Manager, Enterprise Systems & Automation Architect',
    template: '%s | Saad Zafar',
  },
  description:
    'Hands-on IT Manager with 8+ years directing enterprise IT infrastructure, Cisco networking, Odoo ERP, in-house OCR pipelines for QuickBooks, and production SEO web systems.',
  keywords: [
    'Saad Zafar',
    'IT Manager',
    'Enterprise Systems Architect',
    'Cisco CCNA',
    'Odoo ERP',
    'OCR Automation QuickBooks',
    'Karachi Pakistan',
    'Infrastructure Leadership',
    'AEO GEO SEO',
  ],
  authors: [{ name: 'Saad Zafar', url: 'https://linkedin.com/in/szmughal' }],
  creator: 'Saad Zafar',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Saad Zafar | IT Manager, Enterprise Systems & Automation Architect',
    description:
      '8+ years directing enterprise IT infrastructure, Cisco network topology, Odoo ERP, and engineering in-house OCR pipelines for QuickBooks cutting data-entry time by 85%.',
    url: siteUrl,
    siteName: 'Saad Zafar Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Saad Zafar - IT Manager & Enterprise Systems Architect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saad Zafar | IT Manager & Enterprise Systems Architect',
    description:
      'Enterprise IT leadership, in-house OCR automation pipelines for QuickBooks, and production web deployments.',
    creator: '@szmughal',
    images: ['/og-image.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Saad Zafar',
  alternateName: 'Saad Zafar Mughal',
  jobTitle: 'IT Manager | Infrastructure, Enterprise Systems & Automation',
  url: siteUrl,
  image: `${siteUrl}/saad-zafar-headshot.jpg`,
  email: 'saad.zafar060@gmail.com',
  telephone: '+92-333-3415230',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Karachi',
    addressCountry: 'PK',
  },
  alumniOf: [
    {
      '@type': 'EducationalOrganization',
      name: 'University of Karachi',
    },
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Master of Computer Science (MCS)',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Cisco Certified Network Associate (CCNA) Curriculum',
    },
  ],
  sameAs: [
    'https://linkedin.com/in/szmughal',
    'https://github.com/szmughal',
  ],
  knowsAbout: [
    'Enterprise IT Infrastructure & Networks',
    'Cisco Routing & Switching',
    'Odoo ERP Administration & PostgreSQL',
    'In-House OCR Document Extraction for QuickBooks',
    'On-Page & Off-Page SEO',
    'Answer Engine Optimization (AEO/GEO)',
    'Symantec Endpoint Protection & Hybrid Disaster Recovery',
    'Standard Chartered & Soneri Banking SLA Support',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-night font-sans text-fg antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-signal-ink"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
