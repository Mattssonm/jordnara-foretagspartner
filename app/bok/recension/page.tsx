import type { Metadata } from 'next'
import Image from 'next/image'
import { ReviewForm } from './review-form'
import './recension.css'

export const metadata: Metadata = {
  title: 'Recensera Den hållbara företagaren',
  description: 'Har du läst Den hållbara företagaren? Dela din upplevelse och hjälp fler företagare att upptäcka boken.',
  robots: { index: false, follow: true },
}

export default function BookReviewPage() {
  return (
    <div className="book-review-page">
      <section className="book-review-hero">
        <div className="wrap book-review-hero-grid">
          <div>
            <p className="book-review-eyebrow">Den hållbara företagaren · Markus Mattsson</p>
            <h1>Vill du hjälpa fler företagare att upptäcka boken?</h1>
            <p className="book-review-lead">Det känns fortfarande lite overkligt att andra människor läser något jag själv har skrivit. Därför skulle jag bli väldigt glad om du ville berätta vad du tyckte.</p>
            <p>Om boken har gett dig nya insikter eller gjort skillnad i ditt företagande får du gärna berätta om det. Ditt omdöme kan hjälpa en annan företagare att hitta en bok som de verkligen behöver just nu.</p>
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
          <p>Det behöver varken vara långt eller välformulerat. Berätta gärna vad du uppskattade mest, vad du tar med dig och varför du skulle rekommendera boken till en annan företagare. Du väljer själv om recensionen, ditt namn och eventuellt företag och foto får användas i marknadsföringen.</p>
        </div>
        <ReviewForm />
      </section>
    </div>
  )
}
