'use client'

/** Footer link that reopens the cookie preferences panel (ConsentBanner listens for the event). */
export default function CookiePreferencesLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event('lf:open-consent'))} className={className}>
      Cookie preferences
    </button>
  )
}
