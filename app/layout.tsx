import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Auto Scroll Experience',
  description:
    'An immersive auto-scrolling webpage demonstrating smooth infinite motion and context aware controls.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} bg-midnight-900 text-white`}>
      <body className="bg-midnight-900 text-white">{children}</body>
    </html>
  );
}
