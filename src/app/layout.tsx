import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Open_Sans } from 'next/font/google';

const openSans = Open_Sans({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Nanda's Digital Canvas",
  description: "Portfolio of Nanda Kumar M, a Full Stack Web Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className={cn(openSans.className, 'antialiased font-sans')} suppressHydrationWarning>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
