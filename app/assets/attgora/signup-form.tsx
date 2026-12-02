'use client'

import { useEffect } from 'react'
import styles from './page.module.css'

const mailerLiteOrigin = 'https://assets.mailerlite.com'
const account = '303786'
const form = 'XvI33q'

export default function SignupForm() {
  useEffect(() => {
    const browser = window as Window & { __ml__initialized?: boolean }
    const script = document.createElement('script')
    // The universal script scans once per document. Reuse its form renderer on later visits.
    script.src = browser.__ml__initialized
      ? `${mailerLiteOrigin}/jsonp/${account}/forms/${form}?callback=ml.fn.renderEmbeddedForm`
      : `${mailerLiteOrigin}/js/universal.js#account=${account}`
    script.async = true
    document.head.appendChild(script)

    return () => script.remove()
  }, [])

  return <div className={`ml-embedded ${styles.form}`} data-form={form} />
}
