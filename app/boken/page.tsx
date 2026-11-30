import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Den hållbara företagaren',
  description: 'Markus Mattssons bok för dig som vill bygga ett företag som håller i längden.',
}

const bookUrl = 'https://v0-denhallbaraforetagaren-salespage.vercel.app'

export default function BookPage() {
  return <>
    <section className="book-hero">
      <div className="wrap split">
        <div>
          <p className="eyebrow">En bok av Markus Mattsson</p>
          <h1>Den hållbara företagaren</h1>
          <p className="lead">För dig som vill få mer gjort med den tid och energi du har och bygga ett företag som håller i längden.</p>
          <a className="button button-gold" href={`${bookUrl}/#checkout`}>Köp boken <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <Image src="/images/den-hallbara-foretagaren.webp" alt="Bokomslag för Den hållbara företagaren av Markus Mattsson" width={960} height={736} preload />
      </div>
    </section>
    <section className="section wrap split">
      <h2>När företaget tar all din energi</h2>
      <div>
        <p className="lead">Hur hittar du tillbaka till fokus när att-göra-listan aldrig tar slut? I boken delar Markus sina erfarenheter och verktyg för att prioritera, återhämta dig och hitta arbetssätt som håller även när du har mycket att göra.</p>
        <a className="text-link" href={bookUrl}>Läs mer på bokens säljsida <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  </>
}
