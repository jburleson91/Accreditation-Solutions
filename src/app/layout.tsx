import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Accreditation Solutions MVP',
  description: 'CALEA readiness and policy workflow platform.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
