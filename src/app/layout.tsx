import type { Metadata } from 'next';
import 'lenis/dist/lenis.css';
import '../index.css';

const siteTitle = 'Jivadaya | ISKCON Pune';
const siteDescription =
  'Jivadaya is a not-for-profit initiative run by ISKCON Pune, distributing the compassion of Lord Chaitanya to all through books, education, and value-based outreach.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jivadaya.org'),
  title: siteTitle,
  description: siteDescription,
  applicationName: 'Jivadaya ISKCON Pune',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Jivadaya ISKCON Pune',
    title: siteTitle,
    description: siteDescription,
    locale: 'en_IN',
    images: [
      {
        url: '/og-jivadaya.jpg',
        width: 1200,
        height: 630,
        alt: 'ISKCON Pune and Jivadaya logo: Distributing the compassion of Lord Chaitanya to all',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-jivadaya.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Antonio:wght@400;600;700;800&family=Outfit:wght@300;400;500;600;700;800&family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Della+Respira&family=Great+Vibes&family=Cinzel:wght@400;500;600;700;800;900&family=Alex+Brush&family=Caveat:wght@400;600;700&family=Philosopher:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Sacramento&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.cdnfonts.com/css/avenir" rel="stylesheet" />
        <link href="https://fonts.cdnfonts.com/css/alta" rel="stylesheet" />
        <link
          rel="preload"
          href="/font/subset-BricolageGrotesqueCondensed-ExtraBold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/font/subset-BricolageGrotesqueCondensed-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
