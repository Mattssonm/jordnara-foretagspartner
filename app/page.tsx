import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Compass, ReceiptText } from 'lucide-react'
import { BookCall } from '@/components/site'

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Redovisning och utveckling för småföretagare</p>
          <h1>En partner för ett lönsamt företag <em>och en hållbar vardag.</em></h1>
          <p className="lead">Få koll på siffrorna, bolla besluten med någon som känner ditt företag och få mer tid till jobbet du vill göra.</p>
          <div className="actions">
            <BookCall light />
            <Link className="text-link" href="/tjanster">Se våra tjänster <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="hero-visual">
          <Image src="/images/hero-nature.png" alt="" fill sizes="(max-width: 760px) 100vw, 42vw" preload />
        </div>
      </div>
    </section>
    <section className="section wrap">
      <h2>Vad behöver du hjälp med?</h2>
      <div className="service-grid">
        <article className="service-card">
          <ReceiptText aria-hidden="true" />
          <h3>Redovisning</h3>
          <p>Från löpande bokföring och moms till bokslut och deklaration. Du får ett fast pris som är anpassat efter vad ditt företag behöver.</p>
          <Link className="text-link" href="/tjanster#redovisning">Läs om redovisning <ArrowRight size={17} aria-hidden="true" /></Link>
        </article>
        <article className="service-card sage">
          <Compass aria-hidden="true" />
          <h3>Företagspartner</h3>
          <p>En personlig rådgivare för dig som vill ta bättre betalt, förenkla arbetet och veta vad som är viktigast att fokusera på härnäst.</p>
          <Link className="text-link" href="/tjanster#foretagspartner">Läs om Företagspartner <ArrowRight size={17} aria-hidden="true" /></Link>
        </article>
      </div>
    </section>
    <section className="home-note">
      <div className="wrap split section">
        <h2>För dig som är bra på ditt jobb och vill få mer kvar av det.</h2>
        <div>
          <p className="lead">Du kanske driver en hantverksfirma, en mottagning eller ett konsultföretag. Oavsett bransch finns vi för dig som driver eget eller har upp till fem anställda och vill bygga ett företag som fungerar även när du tar ledigt.</p>
          <Link className="text-link" href="/om-oss">Lär känna oss <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  </>
}
