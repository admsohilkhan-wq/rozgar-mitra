import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rozgar Mitra - Jobs & Room Rentals',
  description: 'Find your dream job or the perfect room with Rozgar Mitra.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
