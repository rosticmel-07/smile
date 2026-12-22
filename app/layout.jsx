import { TikTok_Sans } from 'next/font/google';
import { BRAND } from './client';
import SmoothScroll from './pro/SmoothScroll';
import { Dock } from './ui/Header';
import Booking from './ui/Booking';
import { Footer } from './ui/Blocks';
import './globals.css';
import './site.css';

const display = TikTok_Sans({ subsets: ['latin', 'cyrillic'], variable: '--f-display', display: 'swap' });

export const metadata = {
  title: { default: BRAND.meta.title, template: '%s | Стоматологія Smile, Кременчук' },
  description: BRAND.meta.description,
  robots: { index: false, follow: false }, // демо не індексуємо — завжди
};

export const viewport = { themeColor: BRAND.colors.light, width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="uk" suppressHydrationWarning className={display.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">До змісту</a>
        <SmoothScroll />
        <main id="main">{children}</main>
        <Footer />
        <Dock />
        <Booking />
      </body>
    </html>
  );
}
