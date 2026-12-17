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

const offerItems = [
  {
    emoji: "📘",
    title: "Den hållbara företagaren (e-bok)",
    description: "Konkreta perspektiv och övningar som hjälper dig få kontroll över din tid, din energi och ditt företag.",
    value: "249 kr",
  },
  {
    emoji: "✍️",
    title: "Bonus 1 - Arbetsbok med övningar, reflektionsfrågor och implementeringsuppgifter",
    description: "Så att du inte bara läser — utan faktiskt gör jobbet. Utöver övningarna i boken får du en separat arbetsbok med fler reflektionsfrågor, övningar och konkreta uppgifter som hjälper dig att verkligen omsätta det i din vardag.",
    value: "397 kr",
  },
  {
    emoji: "🎥",
    title: "Bonus 2 – Starta Smart (videoserie)",
    description: "En videoserie som hjälper dig omsätta bokens viktigaste principer i verkligheten — steg för steg. Du får konkreta insikter, reflektioner och praktiska råd kring hur du skapar mer klarhet, energi och riktning i ditt företag utan att behöva jobba ännu mer. Perfekt för dig som vill förstå innehållet på djupet och börja använda det direkt i din egen vardag.",
    value: "497 kr",
  },
  {
    emoji: "🛠",
    title: "Bonus 3 - Mitt personliga To-Do-system (Notion Template)",
    description: "Detta är systemet jag själv använder för att få kontroll över allt som behöver göras och samtidigt bli mer produktiv än någonsin förut. Du får en kopia som du kan använda direkt för att sluta ha allt i huvudet och börja arbeta strukturerat — på riktigt.",
    value: "497 kr",
  },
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
            <a className="short-book-cta" href="#offer">Se vad som ingår <ArrowDown size={19} aria-hidden="true" /></a>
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
        <p>I <em>Den hållbara företagaren</em> delar jag det jag lärt mig av min egen utmattning och av att ha hjälpt hundratals företagare att hantera stress, få mer energi och hitta hållbara sätt att driva sina företag. Du får både nya perspektiv och konkreta övningar som hjälper dig förändra det som faktiskt skapar stress, energibrist och brist på fokus i din vardag.</p>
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

      <section className="short-book-section short-book-tinted">
        <div className="wrap short-book-audience">
          <div><p className="short-book-kicker">Är boken för dig?</p><h2>För dig som vill fortsätta framåt – utan att köra slut på dig själv.</h2></div>
          <div><p>Den är skriven för dig som redan driver ett eget företag, men känner att vardagen kostar mer energi än den borde. Du vill få bättre struktur, mer fokus och ett lugnare sätt att arbeta – utan att ge upp dina ambitioner.</p><p>Den passar också dig som vill starta eget och bygga hållbart från början, istället för att ta med gamla stressmönster in i företaget.</p></div>
        </div>
      </section>

      <section id="offer" className="short-book-section short-book-offer">
        <div className="wrap">
          <h2>När du köper boken får du inte bara en bok</h2>
          <p className="short-book-offer-lead">Du får också en arbetsbok, videor och ett system som hjälper dig att förändra hur du arbetar, tänker och bygger ditt företag – direkt.</p>
          <div className="short-book-offer-items">
            {offerItems.map((item) => (
              <article key={item.title} className="short-book-offer-item">
                <span className="short-book-offer-icon" aria-hidden="true">{item.emoji}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p className="short-book-item-value">Värde: {item.value}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="short-book-offer-price">
            <p>Totalt värde: <s>1 640 kr</s></p>
            <p className="short-book-price">249 kr <span>· engångsbetalning</span></p>
            <p>E-boken och alla bonusar levereras direkt.</p>
            <a className="short-book-cta" href="#checkout">Köp e-boken för 249 kr <ArrowRight size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <BookCheckout />
    </div>
  )
}
