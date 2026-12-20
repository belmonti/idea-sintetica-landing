import type { Metadata } from 'next';
import './ghl-transfer.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ideasintetica.pro'),
  title: 'GHL-TRANSFER | Transfiere automatizaciones en GoHighLevel — Idea Sintética',
  description:
    'De una subcuenta a otra. Sin empezar de cero. Transfiere workflows entre subcuentas de GoHighLevel, incluso de distintas agencias, mediante una extensión privada de Chrome.',
  alternates: {
    canonical: 'https://ideasintetica.pro/ghl-transfer',
  },
  openGraph: {
    title: 'GHL-TRANSFER — De una subcuenta a otra. Sin empezar de cero.',
    description:
      'Transfiere automatizaciones entre subcuentas de GoHighLevel, incluso de distintas agencias. Precio de lanzamiento desde US$17.',
    url: 'https://ideasintetica.pro/ghl-transfer',
    siteName: 'Idea Sintética',
    locale: 'es_LA',
    type: 'website',
    images: ['/assets/ghl-transfer/workflows-preview.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GHL-TRANSFER | Automatizaciones entre subcuentas GoHighLevel',
    description:
      'Transfiere workflows entre cuentas de GoHighLevel, incluso de distintas agencias. Desde US$17.',
    images: ['/assets/ghl-transfer/workflows-preview.png'],
  },
};

export default function GhlTransferLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="gt-shell min-h-screen bg-[#05070c] text-[#f8fafc] selection:bg-[#00f5c4] selection:text-[#05070c] relative overflow-x-clip">
      <div className="bg-ambient-glow" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
