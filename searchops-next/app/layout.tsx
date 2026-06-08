import './globals.css';
import type { Metadata } from 'next';
import { site } from '@/lib/data';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'SearchOps Global | Contractor SEO & AI Search Visibility Agency', template: '%s | SearchOps Global' },
  description: site.description,
  robots: { index: true, follow: true },
  openGraph: { title: 'SearchOps Global', description: site.description, url: site.url, siteName: site.name, type: 'website' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
