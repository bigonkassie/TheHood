import type { Metadata } from 'next'
import { Fraunces, Outfit, Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NABORHOOD — Content Intelligence for Creators',
  description:
    'The Ahrefs for social content. Drop Test your video before you post. Get your DEO score, optimization checklist, and performance projection based on what is actually working in your content neighborhood right now.',
  keywords: [
    'content intelligence',
    'creator tools',
    'DEO score',
    'Drop Test',
    'social media optimization',
    'Nigerian creators',
    'content strategy',
    'TikTok analytics',
    'Instagram analytics',
    'content neighborhood',
  ],
  authors: [{ name: 'NABORHOOD' }],
  creator: 'NABORHOOD',
  publisher: 'NABORHOOD',
  metadataBase: new URL('https://thenaborhood.app'),
  openGraph: {
    title: 'NABORHOOD — Content Intelligence for Creators',
    description:
      'Drop Test your video before you post. Know where your content lands before your audience sees it.',
    url: 'https://thenaborhood.app',
    siteName: 'NABORHOOD',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NABORHOOD — Content Intelligence for Creators',
    description:
      'Drop Test your video before you post. Know where your content lands before your audience sees it.',
    creator: '@thenaborhoodapp',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(
        'dark',
        fraunces.variable,
        outfit.variable,
        syne.variable,
        dmSans.variable,
      )}
    >
      <body>
        <TooltipProvider>
          {children}
          <Toaster position="bottom-right" richColors />
        </TooltipProvider>
      </body>
    </html>
  )
}
