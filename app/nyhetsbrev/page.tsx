import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'Nyhetsbrev',
  description: 'Få tips om ett lönsamt företag och en hållbar vardag i Markus Mattssons nyhetsbrev.',
}

export default function Newsletter() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>Nyhetsbrev</h1>
          <p className="lead">
            Få tankar och praktiska tips från Markus Mattsson om hur du bygger ett lönsamt företag och en hållbar vardag.
          </p>
        </div>
      </section>
      <section className="section wrap">
        <div className="service-card max-w-2xl">
          <h2>Prenumerera på nyhetsbrevet</h2>
          <div className="ml-embedded mt-6" data-form="2x0fz0" />
          <noscript>
            <p>Aktivera JavaScript för att använda formuläret.</p>
          </noscript>
          <p className="mt-4 text-sm">
            Läs hur dina uppgifter hanteras i{' '}
            <Link className="underline underline-offset-4" href="/integritetspolicy">
              Jordnära Företagspartners integritetspolicy
            </Link>.
          </p>
        </div>
      </section>
      <Script id="mailerlite-newsletter" strategy="afterInteractive">{`
        window.ml = window.ml || function () {
          (window.ml.q = window.ml.q || []).push(arguments);
        };
        window.ml("account", "303786");
      `}</Script>
      <Script src="https://assets.mailerlite.com/js/universal.js" strategy="afterInteractive" />
    </>
  )
}
