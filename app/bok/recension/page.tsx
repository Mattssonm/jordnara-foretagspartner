import type { Metadata } from 'next'
import Image from 'next/image'
import { ReviewForm } from './review-form'
import './recension.css'

export const metadata: Metadata = {
  title: 'Recensera Den hållbara företagaren',
  description: 'Har du läst Den hållbara företagaren? Berätta vad du tyckte och vad du tar med dig. Din feedback betyder mycket.',
  robots: { index: false, follow: true },
}

export default function BookReviewPage() {
  return (
    <div className="book-review-page">
      <section className="book-review-hero">
        <div className="wrap book-review-hero-grid">
          <div>
            <p className="book-review-eyebrow">Den hållbara företagaren · Markus Mattsson</p>
            <h1>Vad tyckte du om boken?</h1>
            <p className="book-review-lead">Det känns fortfarande lite overkligt att andra människor läser något jag själv har skrivit. Därför skulle jag bli väldigt glad om du ville berätta vad du tyckte.</p>
            <p>Vad fastnade du för? Har du fått med dig något till ditt eget företagande? Och var det något du saknade? Jag vill gärna höra även det som kunde ha varit bättre.</p>
          </div>
          <div className="book-review-cover">
            <Image src="/images/den-hallbara-foretagaren.webp" alt="Omslaget till Den hållbara företagaren" width={960} height={736} />
          </div>
        </div>
      </section>
      <section className="wrap book-review-form-section">
        <div className="book-review-intro">
          <p className="book-review-eyebrow">Din upplevelse</p>
          <h2>Berätta med dina egna ord</h2>
          <p>Det behöver varken vara långt eller välformulerat. Några ärliga meningar räcker gott. Du bestämmer själv om ditt namn, företag och foto får visas tillsammans med recensionen.</p>
        </div>
        <ReviewForm />
      </section>
    </div>
  )
}
