import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export const bookingUrl = 'https://tidycal.com/markusmattsson90/forstasamtal'
export const email = 'markus@jordnaraforetagspartner.se'
export const phone = '073 81 80 343'
export const phoneHref = 'tel:+46738180343'

const navigation = [
  ['Startsida', '/'],
  ['Tjänster', '/tjanster'],
  ['Om oss', '/om-oss'],
  ['Kontakt', '/kontakt'],
  ['Boken', '/boken'],
]

export function BookCall({ light = false }: { light?: boolean }) {
  return <a className={light ? 'button button-gold' : 'button'} href={bookingUrl}>
    Boka ett första samtal <ArrowUpRight size={17} aria-hidden="true" />
  </a>
}

export function Header() {
  return <header className="site-header">
    <div className="wrap header-inner">
      <Link href="/" className="wordmark" aria-label="Jordnära Företagspartner – startsida">
        <Image src="/images/jordnara-liggande.png" alt="" width={250} height={56} preload />
      </Link>
      <nav aria-label="Huvudmeny">
        {navigation.map(([label, href]) => <Link className={href === '/boken' ? 'nav-book' : undefined} key={href} href={href}>{label}</Link>)}
      </nav>
    </div>
  </header>
}

export function Footer() {
  return <>
    <section className="booking">
      <div className="wrap booking-inner">
        <div>
          <h2>Ska vi prata om ditt företag?</h2>
          <p>Berätta vad du behöver hjälp med i ett första förutsättningslöst samtal.</p>
        </div>
        <BookCall light />
      </div>
    </section>
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link href="/" className="footer-logo">
          <Image src="/images/jordnara-staende.png" alt="Jordnära Företagspartner" width={158} height={132} />
        </Link>
        <nav aria-label="Sidfotsmeny">
          {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <address>
          <a href={phoneHref}>{phone}</a>
          <a href={`mailto:${email}`}>{email}</a>
          <span>Broddesonsgatan 24, 302 34 Halmstad</span>
          <span>Momsreg.nr SE900306053101 · Godkänd för F-skatt</span>
        </address>
      </div>
    </footer>
  </>
}
