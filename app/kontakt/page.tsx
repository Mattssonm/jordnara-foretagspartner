import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import { email, phone, phoneHref } from '@/components/site'

export const metadata: Metadata = {
  title: 'Kontakt',
  description: 'Kontakta Jordnära Företagspartner i Halmstad för frågor om redovisning och Företagspartner.',
}

export default function Contact() {
  return <>
    <section className="page-intro">
      <div className="wrap">
        <h1>Kontakt</h1>
        <p className="lead">Har du frågor om redovisning, Företagspartner eller hur ett samarbete kan se ut? Hör av dig till Markus.</p>
      </div>
    </section>
    <section className="section wrap split">
      <div className="service-card contact-card">
        <h2>Markus Mattsson</h2>
        <a className="text-link" href={phoneHref}><Phone size={19} aria-hidden="true" />{phone}</a>
        <a className="text-link" href={`mailto:${email}`}><Mail size={19} aria-hidden="true" />{email}</a>
        <p>Jordnära Företagspartner<br />Broddesonsgatan 24<br />302 34 Halmstad</p>
      </div>
      <div>
        <h2>Vad händer i första samtalet?</h2>
        <p className="lead">Vi pratar om ditt företag, vad du behöver hjälp med och om vårt upplägg passar dig. Om vi bestämmer oss för att jobba tillsammans planerar vi nästa steg.</p>
      </div>
    </section>
  </>
}
