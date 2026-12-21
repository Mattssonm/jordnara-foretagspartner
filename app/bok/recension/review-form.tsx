'use client'

import { useState, type FormEvent } from 'react'
import { Star, Upload, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

type FormState = 'idle' | 'sending' | 'sent' | 'error'

export function ReviewForm() {
  const [rating, setRating] = useState(0)
  const [state, setState] = useState<FormState>('idle')
  const [error, setError] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const bookUrl = 'https://www.jordnaraforetagspartner.se/bok'

  async function copyBookLink() {
    try {
      await navigator.clipboard.writeText(bookUrl)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!rating) { setError('Välj ett betyg från 1 till 5 stjärnor.'); return }
    setError('')
    setState('sending')
    try {
      const formData = new FormData(event.currentTarget)
      formData.set('rating', String(rating))
      if (photo) formData.set('photo', photo)
      const response = await fetch('/api/bok/recension', { method: 'POST', body: formData })
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}))
        throw new Error(payload.error || 'Det gick inte att skicka recensionen.')
      }
      setState('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Något gick fel. Försök igen senare.')
      setState('error')
    }
  }

  if (state === 'sent') return (
    <div className="book-review-success" role="status">
      <CheckCircle2 size={40} aria-hidden="true" />
      <h3>Stort tack för att du delade med dig!</h3>
      <p>Jag uppskattar verkligen att du tog dig tid att berätta vad du tycker. Din recension granskas innan något eventuellt publiceras.</p>
      <p>Har du någon i din närhet som du tror skulle ha nytta av boken? Skicka gärna länken till dem. Ibland kan ett enkelt boktips göra större skillnad än man tror.</p>
      <p><Link href={bookUrl} style={{ overflowWrap: 'anywhere' }}>{bookUrl}</Link></p>
      <div style={{ marginTop: '1rem' }}>
        <button type="button" className="book-review-submit" onClick={copyBookLink}>{copyStatus === 'copied' ? 'Länken är kopierad!' : 'Kopiera länken'}</button>
      </div>
      {copyStatus === 'error' && <p role="status">Markera och kopiera länken ovan manuellt.</p>}
    </div>
  )

  return (
    <form className="book-review-form" onSubmit={submit} encType="multipart/form-data">
      <fieldset className="book-review-stars">
        <legend>Vad ger du boken för betyg? <span aria-hidden="true">*</span></legend>
        <div className="book-review-star-row">
          {[1,2,3,4,5].map(value => (
            <button type="button" className={value <= rating ? 'chosen' : ''} key={value} aria-label={`Ge ${value} av 5 stjärnor`} aria-pressed={rating === value} onClick={() => setRating(value)}>
              <Star fill={value <= rating ? 'currentColor' : 'none'} size={34} aria-hidden="true" />
            </button>
          ))}
        </div>
      </fieldset>
      <label htmlFor="review-text">Vad vill du berätta för andra om boken? <span aria-hidden="true">*</span></label>
      <textarea id="review-text" name="review" required minLength={15} maxLength={3000} rows={6} placeholder="Det jag uppskattade mest med boken var..." />
      <div className="book-review-two-cols">
        <div>
          <label htmlFor="review-name">Ditt namn <span aria-hidden="true">*</span></label>
          <input id="review-name" name="name" required maxLength={100} autoComplete="name" placeholder="Förnamn och efternamn" />
        </div>
        <div>
          <label htmlFor="review-email">Din e-postadress <span aria-hidden="true">*</span></label>
          <input id="review-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="namn@exempel.se" />
          <small>Visas aldrig offentligt. Används bara vid frågor om recensionen.</small>
        </div>
      </div>
      <div className="book-review-two-cols">
        <div>
          <label htmlFor="review-company">Företag (frivilligt)</label>
          <input id="review-company" name="company" maxLength={120} autoComplete="organization" placeholder="Ditt företagsnamn" />
        </div>
        <div>
          <label htmlFor="review-photo">Porträttbild (frivilligt)</label>
          <label htmlFor="review-photo" className="book-review-upload"><Upload size={19} aria-hidden="true" /> {photo ? photo.name : 'Välj en bild (JPG, PNG eller WebP)'}</label>
          <input id="review-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="book-review-file" onChange={event => {
            const file = event.target.files?.[0] ?? null
            setPhoto(file)
            if (file && file.size > 3 * 1024 * 1024) setError('Bilden får vara högst 3 MB.')
            else setError('')
          }} />
          <small>Högst 3 MB. Skicka bara en bild på dig själv som du har rätt att dela.</small>
        </div>
      </div>
      <div className="book-review-consent">
        <label><input type="checkbox" name="publishConsent" value="yes" /> Jag godkänner att min recension, mitt namn och eventuellt företagsnamn och foto får publiceras på webbplatsen, säljsidor och i marknadsföring. Jag kan när som helst återkalla mitt godkännande genom att mejla <a href="mailto:markus@jordnaraforetagspartner.se">markus@jordnaraforetagspartner.se</a>.</label>
      </div>
      <p className="book-review-privacy">Du får gärna skicka en recension även om du inte vill att den publiceras. Uppgifterna skickas via en mejltjänst till Jordnära Företagspartners inbox för att ta emot recensionen och, om du godkänner det, använda den i marknadsföringen. Undvik att skriva känsliga personuppgifter, till exempel om din hälsa. Läs mer i <Link href="/integritetspolicy">integritetspolicyn</Link>.</p>
      <div className="book-review-honeypot" aria-hidden="true"><label htmlFor="review-website">Webbplats</label><input id="review-website" type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
      {error && <p className="book-review-error" role="alert">{error}</p>}
      <button className="book-review-submit" disabled={state === 'sending' || Boolean(photo && photo.size > 3 * 1024 * 1024)} type="submit">{state === 'sending' ? 'Skickar...' : 'Skicka min recension'}</button>
      <p className="book-review-footnote">Stort tack för att du hjälper fler företagare att hitta boken! /Markus</p>
    </form>
  )
}
