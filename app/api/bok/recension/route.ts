import { NextResponse } from 'next/server'
import { createHash } from 'node:crypto'

export const runtime = 'nodejs'

const recipient = 'markus@jordnaraforetagspartner.se'
const maxPhoto = 3 * 1024 * 1024
const maxRequest = maxPhoto + 64 * 1024
const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.REVIEW_EMAIL_FROM
  if (!apiKey || !from) {
    return fail('Recensionsformuläret är ännu inte öppet. Försök igen lite senare.', 503)
  }

  // Reject cross-site form posts. The email recipient is always fixed server-side.
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin &&
      origin !== 'https://www.jordnaraforetagspartner.se' &&
      origin !== 'https://jordnaraforetagspartner.se') {
    return fail('Ogiltig förfrågan.', 403)
  }
  if (Number(request.headers.get('content-length')) > maxRequest) {
    return fail('Bilden får vara högst 3 MB.', 413)
  }
  let data: FormData
  try { data = await request.formData() } catch {
    return fail('Formuläret kunde inte läsas.', 400)
  }
  if (data.get('website')) return fail('Ogiltig förfrågan.', 400)

  const value = (key: string) => {
    const field = data.get(key)
    return typeof field === 'string' ? field.trim() : ''
  }
  const rating = Number(value('rating'))
  const review = value('review')
  const name = value('name')
  const email = value('email')
  const company = value('company')
  const consent = value('publishConsent') === 'yes'
  const photo = data.get('photo')

  if (!Number.isInteger(rating) || rating < 1 || rating > 5 ||
      review.length < 15 || review.length > 3000 ||
      !name || name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      company.length > 120) {
    return fail('Kontrollera att alla obligatoriska fält är korrekt ifyllda.', 400)
  }

  const attachments: { filename: string; content: string }[] = []
  if (photo instanceof File && photo.size > 0) {
    if (photo.size > maxPhoto) return fail('Bilden får vara högst 3 MB.', 400)
    const bytes = Buffer.from(await photo.arrayBuffer())
    const ext = photo.type === 'image/jpeg' && bytes.subarray(0, 3).equals(Buffer.from([255,216,255])) ? 'jpg'
      : photo.type === 'image/png' && bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) ? 'png'
      : photo.type === 'image/webp' && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP' ? 'webp'
      : null
    if (!ext) return fail('Bilden måste vara JPG, PNG eller WebP.', 400)
    attachments.push({ filename: 'portratt.' + ext, content: bytes.toString('base64') })
  }

  const text = [
    'Ny recension av Den hållbara företagaren',
    '',
    'Betyg: ' + rating + '/5',
    'Namn: ' + name,
    'E-post (privat): ' + email,
    'Företag: ' + (company || 'Ej angivet'),
    'Porträttbild: ' + (attachments.length ? 'Bifogad' : 'Ingen'),
    'Godkännande för publicering av recension, namn och eventuellt företag och foto på webbplats, säljsidor och i marknadsföring: ' + (consent ? 'JA' : 'NEJ – endast privat feedback'),
    '',
    'Recension:',
    review,
  ].join('\n')

  const payload = {
    from, to: [recipient], subject: 'Bokrecension – ' + rating + '/5 stjärnor',
    text, attachments,
  }
  // Suppress duplicate deliveries if the same submission is retried.
  const body = JSON.stringify(payload)
  const idempotencyKey = 'book-review-' + createHash('sha256').update(body).digest('hex')
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body,
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    })
    if (!response.ok) {
      // Only log status and a coarse provider category; never log review data or credentials.
      const error = await response.json().catch(() => ({}))
      const message = typeof error.message === 'string' ? error.message.toLowerCase() : ''
      const category = message.includes('not verified') || message.includes('verify your domain') ? 'domain_not_verified'
        : message.includes('api key') ? 'api_key'
        : message.includes('testing emails') ? 'test_recipient_restriction'
        : response.status === 401 || response.status === 403 ? 'authorization'
        : response.status === 429 ? 'rate_limit' : 'provider_rejection'
      console.error('Book review email failed', { status: response.status, category })
      return fail('Recensionen kunde inte skickas just nu. Försök igen senare.', 502)
    }
    const result = await response.json()
    if (typeof result.id !== 'string') return fail('Recensionen kunde inte skickas just nu. Försök igen senare.', 502)
    return NextResponse.json({ ok: true })
  } catch {
    console.error('Book review email failed: network or invalid response')
    return fail('Recensionen kunde inte skickas just nu. Försök igen senare.', 502)
  }
}
