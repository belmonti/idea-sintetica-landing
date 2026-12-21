import type { Metadata } from 'next';
import '../ghl-transfer/ghl-transfer.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ideasintetica.pro'),
  title: 'Blog y Guías Técnicas — Idea Sintética',
  description:
    'Guías prácticas y verificadas sobre GoHighLevel, transferencia de workflows, automatizaciones y operación de sistemas SaaS por Idea Sintética.',
  alternates: {
    canonical: 'https://ideasintetica.pro/blog',
  },
  openGraph: {
    title: 'Blog y Guías Técnicas — Idea Sintética',
    description:
      'Recursos técnicos y comparativas reales sobre GoHighLevel, automatizaciones y workflows.',
    url: 'https://ideasintetica.pro/blog',
    siteName: 'Idea Sintética',
    locale: 'es_LA',
    type: 'website',
    images: ['/assets/ghl-transfer/workflows-preview.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog y Guías Técnicas — Idea Sintética',
    description:
      'Guías prácticas y verificadas sobre GoHighLevel y automatizaciones.',
    images: ['/assets/ghl-transfer/workflows-preview.png'],
  },
};

export default function BlogLayout({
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
