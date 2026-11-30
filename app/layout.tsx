import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Footer, Header } from '@/components/site'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jordnaraforetagspartner.se'),
  title: { default: 'Jordnära Företagspartner', template: '%s | Jordnära Företagspartner' },
  description: 'Personlig redovisning och företagsrådgivning för småföretagare som vill driva ett lönsamt företag och ha en hållbar vardag.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#innehall">Till innehållet</a>
        <Header />
        <main id="innehall">{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
