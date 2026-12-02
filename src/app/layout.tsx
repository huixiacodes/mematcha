import type { Metadata } from 'next';
import { Instrument_Sans } from 'next/font/google';
import './globals.css';
import { about, profile } from '@/data/content';

const sans = Instrument_Sans({ variable: '--font-sans-ui', subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${profile.name} — ${about.title}`,
  description: `${profile.name}, ${about.title} ${about.intro}`,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}
