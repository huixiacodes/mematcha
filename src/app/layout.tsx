import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { profile, hero } from '@/data/content';

const grotesk = Space_Grotesk({ variable: '--font-grotesk', subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.tagline}`,
  description: hero.bio,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${grotesk.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
