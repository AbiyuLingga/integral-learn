import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IntegraCal — Integral Techniques',
  description: 'Khan Academy–style interactive learning platform for university-level integral calculus.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-[#0f1117] text-white">
        {children}
      </body>
    </html>
  );
}
