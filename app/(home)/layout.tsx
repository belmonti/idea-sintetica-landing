import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://ideasintetica.pro/',
  },
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
