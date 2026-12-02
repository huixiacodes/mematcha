import type { Metadata } from 'next';
import { Barlow_Condensed, Instrument_Sans } from 'next/font/google';
import './globals.css';
import { about, profile } from '@/data/content';

const sans = Instrument_Sans({ variable: '--font-sans-ui', subsets: ['latin'] });
const display = Barlow_Condensed({ variable: '--font-display', subsets: ['latin'], weight: ['500'] });

export const metadata: Metadata = {
  title: `${profile.name} — ${about.title}`,
  description: `${profile.name}, ${about.title} ${about.intro}`,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} antialiased`}>
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}
