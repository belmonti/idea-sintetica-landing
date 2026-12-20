import type { Metadata } from 'next';
import '../ghl-transfer/ghl-transfer.css';
import './gracias.css';

export const metadata: Metadata = {
  title: '¡Gracias por tu compra! — GHL-TRANSFER | Idea Sintética',
  description:
    'Confirmación de compra de GHL-TRANSFER. Escríbenos por WhatsApp para recibir tus credenciales de acceso.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function GhlTransferGraciasLayout({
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
