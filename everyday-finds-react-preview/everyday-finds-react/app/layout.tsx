import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Everyday Finds | Grocery planning', description: 'Independent grocery planning tips and a newsletter design preview.', robots: { index: false, follow: false } };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
