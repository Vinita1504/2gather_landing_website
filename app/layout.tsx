import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/components/theme-provider';

const lufga = localFont({
  src: [
    {
      path: '../public/fonts/lufga/LufgaLight.ttf',
      weight: '300',
    },
    {
      path: '../public/fonts/lufga/LufgaRegular.ttf',
      weight: '400',
    },
    {
      path: '../public/fonts/lufga/LufgaMedium.ttf',
      weight: '500',
    },
    {
      path: '../public/fonts/lufga/LufgaSemiBold.ttf',
      weight: '600',
    },
    {
      path: '../public/fonts/lufga/LufgaBold.ttf',
      weight: '700',
    }
  ],
  variable: '--font-lufga',
});

const helveticaNeue = localFont({
  src: [
    {
      path: '../public/fonts/helvetica-neue/HelveticaNeueThin.otf',
      weight: '300',
    },
    {
      path: '../public/fonts/helvetica-neue/HelveticaNeueLight.otf',
      weight: '400',
    },
    {
      path: '../public/fonts/helvetica-neue/HelveticaNeueMedium.otf',
      weight: '500',
    },
    {
      path: '../public/fonts/helvetica-neue/HelveticaNeueBold.otf',
      weight: '700',
    },
  ],
  variable: '--font-helvetica-neue',
});

export const metadata: Metadata = {
  title: '2gather - Where Vibes Belong',
  description: 'Your life, your vibe, your people. All in real life.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${lufga.variable} ${helveticaNeue.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}