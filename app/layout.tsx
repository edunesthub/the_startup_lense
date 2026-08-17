import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';

export const metadata: Metadata = {
  title: {
    default: 'The Startup Lense',
    template: '%s | The Startup Lense',
  },
  description: 'The Bloomberg + YouTube + LinkedIn for early-stage African builders. Discover, follow, and map African tech startups while they are still building.',
  keywords: ['African Founders', 'Startups Africa', 'Tech in Africa', 'Builder Journey', 'Ghana', 'Nigeria', 'Kenya', 'South Africa'],
  icons: {
    icon: [
      {
        url: '/assets/brand/tsl-logo-black.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/assets/brand/tsl-logo-white.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    shortcut: [
      {
        url: '/assets/brand/tsl-logo-black.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/assets/brand/tsl-logo-white.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: [
      {
        url: '/assets/brand/tsl-logo-black.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/assets/brand/tsl-logo-white.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white dark:bg-black text-[#1D1D1F] dark:text-white antialiased selection:bg-[#0071E3]/20 dark:selection:bg-[#00D4FF]/20 selection:text-[#0071E3] dark:selection:text-[#00D4FF]">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
