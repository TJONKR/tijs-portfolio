import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tijs Nieuwboer — Builder. Founder. Maker.',
  description: 'Explore the world of Tijs Nieuwboer — a 3D portfolio featuring islands for each project.',
  openGraph: {
    title: 'Tijs Nieuwboer — Builder. Founder. Maker.',
    description: 'Explore the world of Tijs Nieuwboer — a 3D portfolio featuring islands for each project.',
    url: 'https://tijs.ai',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
