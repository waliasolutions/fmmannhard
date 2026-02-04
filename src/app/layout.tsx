import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ConsentBanner } from '@/components/consent-banner';
import { CookieSettingsModal } from '@/components/cookie-settings';
import { Analytics } from '@/components/analytics';
import { OrganizationJsonLd } from '@/components/structured-data';

export const metadata: Metadata = {
  metadataBase: new URL('https://mannhard.ch'),
  title: {
    default: 'Mannhard – Qualität, die bleibt.',
    template: '%s | Mannhard'
  },
  description:
    'Mannhard begleitet Projekte mit Beratung, Umsetzung und Kursen. Schweizer Qualität mit klarer Struktur.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'de_CH',
    siteName: 'Mannhard'
  },
  robots: {
    index: true,
    follow: true
  }
};

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <ConsentBanner />
        <CookieSettingsModal />
        <Analytics />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
