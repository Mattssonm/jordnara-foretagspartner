'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'
import { LockKeyhole, ShieldCheck, Zap } from 'lucide-react'

export function BookCheckout() {
  const sectionRef = useRef<HTMLElement>(null)
  const [loadCart, setLoadCart] = useState(false)

  useEffect(() => {
    if (window.location.hash === '#checkout') {
      setLoadCart(true)
      return
    }
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadCart(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="checkout" className="short-book-checkout">
      <div className="wrap short-book-checkout-inner">
        <p className="short-book-kicker">Redo att komma igång?</p>
        <h2>Beställ din e-bok</h2>
        <p>Fyll i dina uppgifter och slutför köpet säkert här på sidan. Boken och bonusarna levereras digitalt.</p>
        <div className="short-book-checkout-frame">
          <div
            className="tc-v2-embeddable-target"
            data-thrivecart-account="dothingsyourway"
            data-thrivecart-tpl="v2"
            data-thrivecart-product="31"
            data-thrivecart-embeddable="tc-dothingsyourway-31-UV63O9"
          />
          {loadCart && (
            <Script
              src="//tinder.thrivecart.com/embed/v2/thrivecart.js"
              id="tc-dothingsyourway-31-UV63O9"
              strategy="afterInteractive"
            />
          )}
        </div>
        <div className="short-book-assurances">
          <span><LockKeyhole size={18} aria-hidden="true" /> Säker betalning via ThriveCart</span>
          <span><ShieldCheck size={18} aria-hidden="true" /> 14 dagars garanti</span>
          <span><Zap size={18} aria-hidden="true" /> Digital leverans direkt</span>
        </div>
        <p className="short-book-guarantee"><strong>14 dagars trygghetsgaranti.</strong> Läs boken i lugn och ro. Om du inte tycker att den var värd pengarna får du pengarna tillbaka när du mejlar mig inom 14 dagar. Du får behålla boken och bonusarna.</p>
      </div>
    </section>
  )
}
