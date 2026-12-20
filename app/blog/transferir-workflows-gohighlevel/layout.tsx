import type { Metadata } from 'next';
import '../../ghl-transfer/ghl-transfer.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ideasintetica.pro'),
  title: 'Cómo transferir workflows entre subcuentas y agencias GoHighLevel',
  description:
    'Guía práctica y verificada sobre cómo copiar automatizaciones en GoHighLevel: copia nativa, snapshots, sus limitaciones reales y cuándo conviene usar una extensión como GHL-TRANSFER.',
  alternates: {
    canonical: 'https://ideasintetica.pro/blog/transferir-workflows-gohighlevel',
  },
  openGraph: {
    title: 'Cómo transferir workflows entre subcuentas y agencias GoHighLevel',
    description:
      'Comparativa real entre Copy to Sub-Account, Snapshots y GHL-TRANSFER para mover automatizaciones entre subcuentas y distintas agencias de GoHighLevel.',
    url: 'https://ideasintetica.pro/blog/transferir-workflows-gohighlevel',
    siteName: 'Idea Sintética',
    locale: 'es_LA',
    type: 'article',
    images: ['/assets/ghl-transfer/workflows-preview.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cómo transferir workflows entre subcuentas y agencias GoHighLevel',
    description:
      'Guía verificada: copia nativa, snapshots y exportación JSON local con GHL-TRANSFER.',
    images: ['/assets/ghl-transfer/workflows-preview.png'],
  },
};

export default function TransferirWorkflowsLayout({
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
