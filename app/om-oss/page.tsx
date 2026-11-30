import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Om oss',
  description: 'Lär känna Markus och Jan-Erik Mattsson på Jordnära Företagspartner i Halmstad.',
}

export default function About() {
  return <>
    <section className="page-intro">
      <div className="wrap">
        <h1>Om Jordnära</h1>
        <p className="lead">Vi finns för dig som vill förstå företagets siffror, fatta bättre beslut och ha tid och energi kvar när arbetsdagen är slut.</p>
      </div>
    </section>
    <section className="section wrap">
      <h2>Möt Markus och Jan-Erik</h2>
      <div className="team-grid">
        <article className="portrait">
          <Image src="/images/markus-mattsson.png" alt="Markus Mattsson" width={1254} height={1254} />
          <div>
            <h3>Markus Mattsson</h3>
            <p>Markus har arbetat med redovisning sedan 2014 och har sju års erfarenhet som stress- och produktivitetscoach. Han har också arbetat som försäljningschef och systemutvecklare och skrivit boken <em>Den hållbara företagaren</em>.</p>
            <p>Med Markus kan du räkna på vad du behöver ta betalt för dina uppdrag och prata igenom hur du faktiskt genomför en prishöjning.</p>
          </div>
        </article>
        <article className="portrait">
          <Image src="/images/jan-erik-mattsson.png" alt="Jan-Erik Mattsson" width={1254} height={1254} />
          <div>
            <h3>Jan-Erik Mattsson</h3>
            <p>Jan-Erik har 20 års erfarenhet av skatt och redovisning. Han hjälper företagare med allt från NE-bilagor för skogs- och jordbruk till komplexa skattefrågor i aktiebolag.</p>
          </div>
        </article>
      </div>
    </section>
  </>
}
