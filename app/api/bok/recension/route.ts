import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

// Reviews contain personal data. Never store them in the public GitHub repository.
// Set REVIEW_WEBHOOK_URL to a private, access-controlled receiver (e.g. a Make
// scenario with a secured data store) before enabling real submissions.
export async function POST(request: Request) {
  const webhook = process.env.REVIEW_WEBHOOK_URL
  if (!webhook) {
    return NextResponse.json({ error: 'Recensionsformuläret är ännu inte öppet. Försök igen lite senare.' }, { status: 503 })
  }

  const data = await request.formData()
  if (data.get('website')) return NextResponse.json({ ok: true })

  const rating = Number(data.get('rating'))
  const review = String(data.get('review') ?? '').trim()
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const company = String(data.get('company') ?? '').trim()
  const consent = data.get('publishConsent') === 'yes'
  const photo = data.get('photo')

  if (!Number.isInteger(rating) || rating < 1 || rating > 5 ||
      review.length < 15 || review.length > 3000 ||
      !name || name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      company.length > 120) {
    return NextResponse.json({ error: 'Kontrollera att alla obligatoriska fält är korrekt ifyllda.' }, { status: 400 })
  }

  if (photo instanceof File && photo.size > 0) {
    if (photo.size > 3 * 1024 * 1024 || !['image/jpeg','image/png','image/webp'].includes(photo.type)) {
      return NextResponse.json({ error: 'Bilden måste vara JPG, PNG eller WebP och högst 3 MB.' }, { status: 400 })
    }
  }

  const outgoing = new FormData()
  outgoing.set('rating', String(rating))
  outgoing.set('review', review)
  outgoing.set('name', name)
  outgoing.set('email', email)
  outgoing.set('company', company)
  outgoing.set('publishConsent', consent ? 'yes' : 'no')
  outgoing.set('submittedAt', new Date().toISOString())
  if (photo instanceof File && photo.size > 0) outgoing.set('photo', photo, photo.name)

  try {
    const response = await fetch(webhook, { method: 'POST', body: outgoing, signal: AbortSignal.timeout(10000), cache: 'no-store' })
    if (!response.ok) throw new Error('Review receiver returned a failure')
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Recensionen kunde inte skickas just nu. Försök igen senare.' }, { status: 502 })
  }
}
