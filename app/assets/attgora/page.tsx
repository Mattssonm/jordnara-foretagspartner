import type { Metadata } from 'next'
import Image from 'next/image'
import Script from 'next/script'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Att-göra-lista',
  description: 'Få en kopia av min Notion Template för att vara den mest pålitliga och strukturerade personen du känner.',
}

export default function AttgoraPage() {
  return (
    <>
      <section className={`section ${styles.section}`}>
        <div className={`wrap service-card ${styles.card}`}>
          <h1>
            Vill du få kontroll över allt som behöver göras och samtidigt{' '}
            <em>bli mer produktiv än någonsin förut?</em>
          </h1>
          <figure className={styles.illustration}>
            <figcaption>Den bästa att göra-listan för mindre negativ stress</figcaption>
            <Image
              src="/images/attgoralista.png"
              alt=""
              width={1920}
              height={1080}
              sizes="(max-width: 760px) 90vw, 560px"
            />
          </figure>
          <p className={`lead ${styles.description}`}>
            Få en kopia av min Notion Template, som jag själv använder för att vara den mest
            pålitliga och strukturerade personen jag känner.
          </p>
          <div className={`ml-embedded ${styles.form}`} data-form="XvI33q" />
          <noscript>
            <p>
              <a className="text-link" href="https://connect.mailerlite.com/forms/303786/112009736659928112/share">
                Öppna formuläret i MailerLite
              </a>
            </p>
          </noscript>
          <p className={styles.privacy}>
            Genom att sända in dina uppgifter godtar du också vår{' '}
            <a href="/integritetspolicy">integritetspolicy</a>.
          </p>
        </div>
      </section>
      <Script src="https://assets.mailerlite.com/js/universal.js#account=303786" strategy="afterInteractive" />
    </>
  )
}
