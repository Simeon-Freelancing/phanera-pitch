import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/lib/content';
import './globals.css';

const image = { url: '/share-image.png', width: 1200, height: 630 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: { type: 'website', title: site.title, description: site.socialDescription, url: '/', images: [image] },
  twitter: { card: 'summary_large_image', images: [image] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
