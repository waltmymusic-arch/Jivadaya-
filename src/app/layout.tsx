import type { Metadata } from 'next';
import 'lenis/dist/lenis.css';
import '../index.css';

export const metadata: Metadata = {
  title: 'JIVADAYA - Spiritual Wisdom & Literature',
  description: 'Digital Temple of Knowledge - Sacred Library of Wisdom, Spiritual Books & Compassionate Service',
  icons: {
    icon: '/favicon.ico',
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
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Antonio:wght@400;600;700;800&family=Outfit:wght@300;400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Della+Respira&family=Great+Vibes&family=Cinzel:wght@400;500;600;700;800;900&family=Alex+Brush&family=Caveat:wght@400;600;700&family=Philosopher:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Sacramento&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.cdnfonts.com/css/avenir" rel="stylesheet" />
        <link href="https://fonts.cdnfonts.com/css/alta" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
