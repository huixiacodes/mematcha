import type { Metadata } from 'next';
import { Inter_Tight } from 'next/font/google';
import './globals.css';
import { hero, profile } from '@/data/content';

const tight = Inter_Tight({ variable: '--font-tight', subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${profile.name} — ${hero.headline.join(' ')}`,
  description: `${profile.name}, ${hero.headline.join(' ')} ${hero.sub}`,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${tight.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
