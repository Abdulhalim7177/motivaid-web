import type { Metadata, Viewport } from 'next';
import { SITE_CONFIG } from '@/data/content';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  keywords: [
    'MotivAid',
    'maternal health',
    'postpartum haemorrhage',
    'WHO E-MOTIVE',
    'AI blood loss estimation',
    'wearables vitals monitoring',
    'clinical decision support',
  ],
  icons: {
    icon: '/favicon.png',
    apple: '/images/icon.png',
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/images/icon.png',
        width: 1024,
        height: 1024,
        alt: 'MotivAid brand icon',
      },
    ],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ['/images/icon.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#1A0A14',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap"
        />
      </head>
      <body className="selection:bg-[#FF4D94]/30 selection:text-[#FFC2DB]">{children}</body>
    </html>
  );
}
