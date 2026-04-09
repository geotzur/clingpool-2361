import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingCallButton } from '@/components/FloatingCallButton';
import { company } from '@/lib/data';

export const metadata: Metadata = {
  title: {
    default: `${company.name} | Air Duct Cleaning in California | Free Estimates`,
    template: `%s | ${company.name} — California`,
  },
  description: company.tagline,
  keywords: [
    'air duct cleaning California',
    'air duct cleaning near me',
    'HVAC duct cleaning California',
    'NADCA certified duct cleaning',
    'dryer vent cleaning California',
    'residential air duct cleaning',
    'commercial air duct cleaning',
    'indoor air quality California',
    'duct cleaning Los Angeles',
    'duct cleaning San Francisco',
    'duct cleaning San Diego',
    'duct cleaning Sacramento',
    'air filter replacement California',
    'UV light installation HVAC',
    'mold remediation ducts California',
  ],
  openGraph: {
    title: `${company.name} | Air Duct Cleaning in California | Free Estimates`,
    description: company.tagline,
    type: 'website',
    locale: 'en_US',
    siteName: company.name,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'US-CA',
    'geo.placename': 'California, USA',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body bg-white text-surface-dark antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}
