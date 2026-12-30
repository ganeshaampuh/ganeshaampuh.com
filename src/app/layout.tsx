import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Space_Mono, Syne } from 'next/font/google'
import './globals.css'
import GoogleAnalytics from '@/components/google-analytics'
import Nav from '@/components/nav'
import { ViewTransitions } from 'next-view-transitions'
import { ThemeProvider } from '@/components/theme-provider'
import { SITE_URL } from '@/lib/utils'

const syne = Syne({
  subsets: ['latin'],
  weight: '800',
  variable: '--font-syne',
})
const grotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
})
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const mono = Space_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-mono',
  preload: false,
})
const fonts = [syne, grotesk, inter, mono].map((f) => f.variable).join(' ')

const title = 'Ganesha Ampuh - Software Engineer'
const description =
  'Frontend software engineer building fast, scalable web applications. Comes with a game about scrolling while an AI agent does the work.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  // './' resolves to the address of the page being shown, so every page points
  // to itself.
  alternates: { canonical: './' },
  openGraph: { title, description, url: './', type: 'website' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className={fonts} suppressHydrationWarning>
        <body className="font-sans">
          <ThemeProvider attribute="class" disableTransitionOnChange>
            <Nav />
            <main>{children}</main>
          </ThemeProvider>
          <GoogleAnalytics />
        </body>
      </html>
    </ViewTransitions>
  )
}
