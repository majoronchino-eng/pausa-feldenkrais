import '../src/styles.css';
import { Analytics } from '@vercel/analytics/next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'Marcela Bretschneider | Método Feldenkrais',
  description: 'Marcela Bretschneider | Método Feldenkrais',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
