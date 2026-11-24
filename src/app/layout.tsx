import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CommandPalette } from '@/components/ui/CommandPalette';

export const metadata: Metadata = {
  title: 'VoltShare | Peer-to-Peer EV Charging Network Bengaluru',
  description:
    'Charge anywhere. Share everywhere. Rent unused private and commercial EV chargers across Bengaluru.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans bg-offwhite dark:bg-charcoal-950 text-charcoal dark:text-offwhite-100 transition-colors">
        <Navbar />
        <main className="flex-1 flex flex-col pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileNav />
        <CommandPalette />
      </body>
    </html>
  );
}
