import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { BookCheckout } from './book-checkout'

export const metadata: Metadata = {
  title: 'Den hållbara företagaren – köp boken',
  description: 'En konkret bok för dig som vill driva ett lönsamt företag utan att förlora din energi, ditt fokus och din frihet. Läs om innehållet och köp e-boken.',
}

const lessons = [
  'Förstå vad som skapar stress i ditt företag – och hur du kan förhålla dig till den på ett nytt sätt.',
  'Hitta energiläckorna och få mer kraft kvar när arbetsdagen är slut.',
  'Prioritera rätt, skapa enkla system och få viktiga saker gjorda utan att arbeta fler timmar.',
  'Sätta gränser, våga ta betalt för ditt värde och sluta överleverera.',
  'Bygga ett företag som passar dig och livet du faktiskt vill leva.',
]

export default function BookPage() {
  return (
    <div className="short-book">
      <section className="short-book-hero">
        <div className="wrap short-book-hero-grid">
          <div>
            <p className="short-book-eyebrow">Den hållbara företagaren · Markus Mattsson</p>
            <h1>Byggde du ditt företag för att få mer frihet – men har aldrig känt dig så instängd som nu?</h1>
            <p className="short-book-lead">Du ska inte behöva välja mellan att lyckas i företaget och att må bra under tiden. Den här boken hjälper dig att ta tillbaka kontrollen över din tid, din energi och hur du driver ditt företag.</p>
            <a className="short-book-cta" href="#checkout">Köp e-boken för 249 kr <ArrowDown size={19} aria-hidden="true" /></a>
            <p className="short-book-minor">Direkt tillgång · 14 dagars trygghetsgaranti</p>
          </div>
          <div className="short-book-cover">
            <Image src="/images/den-hallbara-foretagaren.webp" alt="Den hållbara företagaren, bok av Markus Mattsson" width={960} height={736} priority />
          </div>
        </div>
      </section>

      <section className="short-book-section wrap short-book-intro">
        <p className="short-book-kicker">En bok att använda, inte bara läsa</p>
        <h2>Företaget ska fungera. Men du ska också göra det.</h2>
        <p>Det är lätt att fylla dagarna med kundarbete, mejl, avbrott och allt som måste lösas. Ändå kan det kännas som att du aldrig kommer ikapp. Och när du väl är ledig fortsätter tankarna på företaget.</p>
        <p>I <em>Den hållbara företagaren</em> delar jag insikterna från min egen utmattning och arbetet med hundratals människor. Du får både nya perspektiv och konkreta övningar som hjälper dig förändra det som faktiskt skapar stress, energibrist och brist på fokus i din vardag.</p>
      </section>

      <section className="short-book-section short-book-tinted">
        <div className="wrap">
          <p className="short-book-kicker">Det här får du med dig</p>
          <h2>Fler resultat. Mindre onödigt slit.</h2>
          <div className="short-book-learning-grid">
            {lessons.map((lesson) => <div key={lesson} className="short-book-learning"><Check size={21} aria-hidden="true" /><p>{lesson}</p></div>)}
          </div>
        </div>
      </section>

      <section className="short-book-section wrap">
        <p className="short-book-kicker">En tydlig väg framåt</p>
        <h2>Tre delar som bygger på varandra</h2>
        <div className="short-book-steps">
          <article><span>01 · Klarhet</span><h3>Skapa klarhet</h3><p>Förstå var du står, vad du egentligen vill och varför förändringen är viktig för dig.</p></article>
          <article><span>02 · Energi</span><h3>Hitta kraften</h3><p>Lär dig förhålla dig till stress, ta hand om din självkänsla och använda din energi klokare.</p></article>
          <article><span>03 · Handlingskraft</span><h3>Ta kommandot</h3><p>Skapa struktur, få rätt saker gjorda och forma en affärsmodell som fungerar för dig.</p></article>
        </div>
        <p className="short-book-exercises">Varje kapitel avslutas med övningar som hjälper dig att omsätta det du läser i ditt eget liv och företag.</p>
      </section>

      <section className="short-book-section short-book-tinted">
        <div className="wrap short-book-audience">
          <div><p className="short-book-kicker">Är boken för dig?</p><h2>För dig som vill fortsätta framåt – utan att köra slut på dig själv.</h2></div>
          <div><p>Den är skriven för dig som redan driver ett eget företag, men känner att vardagen kostar mer energi än den borde. Du vill få bättre struktur, mer fokus och ett lugnare sätt att arbeta – utan att ge upp dina ambitioner.</p><p>Den passar också dig som vill starta eget och bygga hållbart från början, istället för att ta med gamla stressmönster in i företaget.</p></div>
        </div>
      </section>

      <section className="short-book-section wrap short-book-offer">
        <p className="short-book-kicker">Boken och bonusarna</p>
        <h2>Allt du behöver för att börja</h2>
        <p>Du får e-boken <strong>Den hållbara företagaren</strong> och de bonusar som hör till det nuvarande erbjudandet: en separat arbetsbok med extra övningar, videoserien <strong>Starta Smart</strong> och mitt personliga att-göra-system i Notion.</p>
        <p className="short-book-price">249 kr <span>· engångsbetalning</span></p>
        <a className="short-book-cta" href="#checkout">Gå till köpet <ArrowRight size={19} aria-hidden="true" /></a>
      </section>

      <BookCheckout />
    </div>
  )
}
