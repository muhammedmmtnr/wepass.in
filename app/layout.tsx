import type { Metadata, Viewport } from 'next';
import './globals.css';
import { homepageFaqs } from '@/lib/homepageFaqs';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'WePass',
      url: 'https://wepass.in',
      logo: 'https://wepass.in/brand/wepass-icon.png',
      telephone: '+91 74064 00140',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'WePass',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web browser',
      url: 'https://wepass.in',
      description: 'QR-based queue management software that guests can use without downloading an app.',
      offers: [
        {
          '@type': 'Offer',
          name: 'WePass Basic',
          price: '299',
          priceCurrency: 'INR',
          url: 'https://wepass.in/#pricing',
        },
        {
          '@type': 'Offer',
          name: 'WePass Premium',
          price: '599',
          priceCurrency: 'INR',
          url: 'https://wepass.in/#pricing',
        },
        {
          '@type': 'Offer',
          name: 'WePass Custom',
          priceCurrency: 'INR',
          description: 'Custom pricing is provided after a discussion with the WePass team.',
          url: 'https://wepass.in/#pricing',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: homepageFaqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: answer,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://wepass.in'),
  title: 'WePass – QR Queue Management | Free Demo',
  description: 'A pass has always meant order. Manage every queue with one WePass account and let guests join without an app.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://wepass.in/',
    siteName: 'WePass',
    title: 'WePass – QR Queue Management | Free Demo',
    description: 'A pass has always meant order. Manage every queue with one WePass account and let guests join without an app.',
    images: ['/brand/logo-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WePass – QR Restaurant Queue Management | Free Demo',
    description: 'Let guests join your restaurant queue by QR code, no app needed. Track waits live and manage tables with WePass. Book a free demo.',
    images: ['/brand/logo-card.png'],
  },
  icons: {
    icon: '/brand/wepass-icon.png',
    apple: '/brand/wepass-icon.png',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#237A50',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-surface-subtle text-slate-800 antialiased selection:bg-wepass-100 selection:text-wepass-800">
        {children}
      </body>
    </html>
  );
}
