import type { Metadata } from 'next'
import { BookCall } from '@/components/site'

export const metadata: Metadata = {
  title: 'Tjänster',
  description: 'Redovisning till anpassat fastpris och personlig företagsrådgivning för dig som driver eget eller har upp till fem anställda.',
}

export default function Services() {
  return <>
    <section className="page-intro">
      <div className="wrap">
        <h1>Redovisning och Företagspartner</h1>
        <p className="lead">För dig som driver eget eller har upp till fem anställda. Välj det stöd du behöver för ekonomin, företaget och vardagen.</p>
      </div>
    </section>
    <section id="redovisning" className="section wrap split">
      <div>
        <h2>Redovisning till anpassat fastpris</h2>
        <p className="lead">Vi tar hand om redovisningen för din enskilda firma eller ditt aktiebolag. Du får löpande koll på ekonomin och vet vad hjälpen kostar.</p>
        <BookCall />
      </div>
      <div className="service-card">
        <h3>Det här kan vi hjälpa dig med</h3>
        <ul className="detail-list">
          <li>Löpande bokföring och avstämningar</li>
          <li>Momsredovisning och ekonomiska rapporter</li>
          <li>Bokslut, årsredovisning och deklarationer utifrån din företagsform</li>
        </ul>
        <p>Vi går igenom vad du behöver och sätter ett individuellt fastpris utifrån omfattningen. Du betalar för det stöd du behöver.</p>
        <p>När du flyttar din löpande redovisning till oss ingår Företagspartner de första sex månaderna. Du får också ekonomiska rapporter varje månad som vi kan använda i samtalen.</p>
      </div>
    </section>
    <section id="foretagspartner" className="home-note">
      <div className="wrap section">
        <div className="split">
          <div>
            <h2>Företagspartner</h2>
            <p className="lead">Bolla beslut med Markus och följ upp vad som faktiskt gör skillnad. Om omsättningen ökar men vinsten står still kan ni till exempel räkna på vilka uppdrag som lönar sig och vilka priser som behöver justeras.</p>
            <BookCall />
          </div>
          <div className="service-card">
            <h3>1 500 kr per månad</h3>
            <p>Exklusive moms. Minst sex månaders samarbete, därefter en månads uppsägningstid.</p>
            <p>Ni kan jobba med prissättning, försäljning, administration och arbetssätt, med plats för frågor om hur du vill ha det i vardagen som företagare.</p>
          </div>
        </div>
        <h3 className="steps-heading">Så arbetar vi tillsammans</h3>
        <div className="steps">
          <article><h4>Starta med riktningen</h4><p>På uppstartsmötet sätter vi, med inspiration från EOS, en tioårsvision och mål för tre år, ett år och det närmaste kvartalet.</p></article>
          <article><h4>Följ upp varje månad</h4><p>Vi ses i en timme de flesta månader. Vid kvartalsskiftet avsätter vi två timmar för att ta tag i större frågor och välja nästa kvartals prioriteringar.</p></article>
          <article><h4>Mejla mellan mötena</h4><p>Mejlsupport ingår för frågor om det vi jobbar med. Markus svarar inom 24 timmar på vardagar.</p></article>
        </div>
      </div>
    </section>
  </>
}
