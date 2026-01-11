import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://sakshigupta.research'), // Required for resolving social images
  title: 'Sakshi Gupta | AI Researcher & Undergraduate Scientist',
  description: 'Undergraduate AI Researcher @ Chandigarh University. Focused on AI for Healthcare, Computer Vision, and Generative AI. Explore my research publications, projects, and insights on the future of medical technology.',
  keywords: [
    'Sakshi Gupta',
    'AI Researcher',
    'Computer Vision',
    'Medical AI',
    'Machine Learning',
    'Healthcare AI',
    'Skin Lesion Analysis',
    'Chandigarh University Researcher',
    'Deep Learning',
    'Generative AI Medical',
  ],
  authors: [{ name: 'Sakshi Gupta' }],
  creator: 'Sakshi Gupta',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sakshigupta.research', // Placeholder domain
    title: 'Sakshi Gupta | AI Researcher Portfolio',
    description: 'Deep dives into AI research, technical implementations, and the future of healthcare technology.',
    siteName: 'Sakshi Gupta Research Portfolio',
    images: [
      {
        url: '/api/placeholder/1200/630',
        width: 1200,
        height: 630,
        alt: 'Sakshi Gupta Research Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sakshi Gupta | AI Researcher',
    description: 'Undergraduate AI Researcher focused on Healthcare & Computer Vision.',
    creator: '@sakshigupta', // Placeholder twitter
    images: ['/api/placeholder/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="border-t mt-20 py-8 text-center text-slate-600">
      <p>© {new Date().getFullYear()} Sakshi Gupta. All rights reserved.</p>
      <p className="text-sm mt-2">Built with Next.js & Tailwind CSS</p>
    </footer>
  );
}