import type { Metadata } from 'next'
import { email } from '@/components/site'

export const metadata: Metadata = {
  title: 'Integritetspolicy',
  description: 'Information om Jordnära Företagspartners behandling av personuppgifter.',
}

const purposes = [
  ['Förhandla och fullgöra avtal med dig, genom att t.ex. leverera tjänster', 'Avtalsenlig förpliktelse'],
  ['Dokumentera, administrera och följa upp historik kring avtalsrelationen', 'Avtalsenlig förpliktelse'],
  ['Hantera klagomål och tillhandahålla kundservice', 'Avtalsenlig förpliktelse och berättigat intresse'],
  ['Administration av betaltransaktioner', 'Avtalsenlig förpliktelse'],
  ['Planera, organisera och utveckla verksamheten', 'Berättigat intresse'],
  ['Marknadsföring av egna tjänster', 'Berättigat intresse'],
  ['Dokumentera verksamheten, exempelvis goodwill, säkerhet m.m.', 'Berättigat intresse och rättslig förpliktelse'],
  ['Dokumentera administration av försäkringsärenden', 'Berättigat intresse och rättslig förpliktelse'],
  ['Systemadministration', 'Berättigat intresse'],
  ['Fullgöra bokföringsskyldighet enligt lag samt andra krav enligt lag', 'Rättslig förpliktelse'],
  ['Fastställa, göra gällande eller försvara rättsliga anspråk', 'Berättigat intresse'],
]

export default function PrivacyPolicy() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>Integritetspolicy</h1>
          <p className="lead">Information till kunder om Jordnära Företagspartners behandling av personuppgifter</p>
        </div>
      </section>
      <article className="section wrap max-w-4xl space-y-9 break-words">
        <section>
          <h2 className="text-2xl">Jordnära Företagspartner värnar om att skydda din personliga integritet</h2>
          <p>Jordnära Företagspartner, org. nr 900306-0531 värnar om att skydda din personliga integritet. Vi arbetar därför aktivt med att skydda dina personuppgifter på bästa sätt i enlighet med denna personuppgiftspolicy och gällande lagstiftning.</p>
        </section>
        <section>
          <h2 className="text-2xl">Vem är personuppgiftsansvarig?</h2>
          <p>Markus Mattsson, 900306-0531, med enskild firma Jordnära Företagspartner, org. nr 900306-0531 är personuppgiftsansvarig för behandlingen av dina personuppgifter som beskrivs i denna informationstext. Jordnära Företagspartner benämns fortsättningsvis som "Jordnära Företagspartner", "vi" eller "oss".</p>
        </section>
        <section>
          <h2 className="text-2xl">Vilka personuppgifter behandlar vi?</h2>
          <p>Vi behandlar de uppgifter som du lämnar till oss, exempelvis vid anmälan till ett kostnadsfritt webbinarium eller vid köp av våra tjänster. De personuppgifter vi behandlar är exempelvis: namn och personnummer, adress, telefonnummer, e-postadress, användarnamn, köp- och betalningsinformation, bild, video- eller ljudupptagning, och uppgifter om hälsa</p>
        </section>
        <section>
          <h2 className="text-2xl">Särskilt om uppgifter om hälsa</h2>
          <p>Jordnära Företagspartner behandlar enbart uppgifter om hälsa om du uttryckligen har samtyckt till detta, och endast för de ändamål du har godkänt. Du kan alltid återkalla ditt samtycke genom att meddela Jordnära Företagspartner att du inte längre samtycker till behandlingen av hälsouppgifter (se kontaktuppgifter till oss nedan).</p>
        </section>
        <section>
          <h2 className="text-2xl">Särskilt om bild, video- eller ljudupptagningar</h2>
          <p>Samtal som du har med våra medarbetare eller konsulter kan komma att spelas in med video- eller ljudupptagning. Detta kan ske för att utveckla vår verksamhet (exempelvis i utbildningsändamål) och för att tillhandahålla kundservice. Video- eller ljudupptagningar avsedda att utveckla vår verksamhet och tillhandahålla kundservice sparas som längst i 12 månader.</p>
        </section>
        <section>
          <h2 className="text-2xl">Varför behandlar vi dina personuppgifter?</h2>
          <p>Det är en förutsättning för att vi ska kunna ingå avtal med dig som kund att du lämnar dina personuppgifter till oss. Nedan anges i tabellform för vilka ändamål Jordnära Företagspartner behandlar dina personuppgifter och vilka rättsliga grunder Jordnära Företagspartner har för behandling av dina personuppgifter.</p>
          <table className="mt-5 w-full border-collapse text-left text-sm sm:text-base">
            <thead className="bg-[#e6ebe8]">
              <tr>
                <th scope="col" className="p-3">Ändamål</th>
                <th scope="col" className="p-3">Rättslig grund</th>
              </tr>
            </thead>
            <tbody>
              {purposes.map(([purpose, basis]) => (
                <tr key={purpose} className="border-b border-[#d9d2c4] align-top">
                  <td className="p-3">{purpose}</td>
                  <td className="p-3">{basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section>
          <h2 className="text-2xl">Med vilka delar Jordnära Företagspartner dina personuppgifter?</h2>
          <p>Jordnära Företagspartner kan komma att lämna ut dina personuppgifter till våra konsulter, samarbetspartner, våra leverantörer av IT-tjänster och datasystem samt finansiella och juridiska tjänster, branschorganisationer, försäkringsbolag, banker, delgivningsman och till myndigheter och andra offentliga organ. Jordnära Företagspartner behandlar som regel inte dina personuppgifter utanför EU/EES. I den mån behandling av dina personuppgifter sker utanför EU/EES sker sådan behandling alltid enligt gällande lag och med iakttagande av föreskrivna skyddsregler.</p>
        </section>
        <section>
          <h2 className="text-2xl">Hur länge behandlar vi dina personuppgifter?</h2>
          <p>Vi behandlar som utgångspunkt dina personuppgifter under den tid som avtalsförhållandet består och som längst i 3 år därefter. Vissa personuppgifter kan sparas under en längre tid beroende på varför personuppgifterna behandlas. De personuppgifter som behandlas för att kunna sköta vår ekonomi och bokföring enligt lag sparas i sju år. Vi kan spara dina personuppgifter i upp till elva år (eller under den tid som tvist pågår) för att kunna fastställa, göra gällande eller försvara oss mot rättsliga anspråk. För att kunna fastställa, göra gällande eller försvara oss mot miljörättsliga anspråk kan vi behandla dina personuppgifter under en längre tid.</p>
        </section>
        <section>
          <h2 className="text-2xl">Vad har du för rättigheter?</h2>
          <p>Du har rätt att få tillgång till dina personuppgifter som Jordnära Företagspartner behandlar. Du har också rätt att begära radering, rättelse eller begränsning av behandlingen av dina personuppgifter, att invända mot Jordnära Företagspartners behandling av dina personuppgifter och att få ut dina personuppgifter i ett strukturerat, allmänt använt och maskinläsbart format för överföring till annan leverantör (s.k. dataportabilitet). Kontakta Jordnära Företagspartner om du vill utnyttja någon av dessa rättigheter. Du har alltid rätt att få närmare information om personuppgiftsbehandling som sker med stöd av en s.k. intresseavvägning (se tabellen ovan) samt att invända mot sådan behandling. Du har också alltid rätt att avregistrera dig från direktmarknadsföring. Om du har synpunkter på Jordnära Företagspartners behandling av dina personuppgifter kan du lämna in ett klagomål till Integritetsskyddsmyndigheten.</p>
        </section>
        <section>
          <h2 className="text-2xl">Hör av dig om du har frågor</h2>
          <p>Om du har frågor eller synpunkter på Jordnära Företagspartners behandling av dina personuppgifter, tveka inte att höra av dig till Jordnära Företagspartner via post, Jordnära Företagspartner, Broddesonsgatan 24, 30234, Halmstad eller via e-post på <a className="underline underline-offset-4" href={`mailto:${email}`}>{email}</a></p>
        </section>
      </article>
    </>
  )
}
