/**
 * Cookie consent (Google Consent Mode v2). Opt-out by default in the US: measurement and ads are on,
 * and a visitor can turn either off from "Manage preferences" (banner or footer). In Europe/UK time
 * zones the default is off until the visitor accepts. The choice is stored on the visitor's browser.
 * The matching default is set before Tag Manager loads, in app/layout.tsx.
 */
export const CONSENT_KEY = 'lf_consent'
export const SEEN_KEY = 'lf_consent_seen'

export interface Consent {
  analytics: boolean
  ads: boolean
}

type Gtag = (...args: unknown[]) => void

export function isOptInRegion(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    return /^(Europe|Atlantic\/(Reykjavik|Canary|Faroe|Madeira|Azores))\//.test(tz)
  } catch {
    return false
  }
}

export function getStoredConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const c = JSON.parse(raw) as Partial<Consent>
    return { analytics: !!c.analytics, ads: !!c.ads }
  } catch {
    return null
  }
}

/** What applies right now: the stored choice, else the regional default. */
export function currentConsent(): Consent {
  return getStoredConsent() ?? { analytics: !isOptInRegion(), ads: !isOptInRegion() }
}

export function adsAllowed(): boolean {
  return currentConsent().ads
}

export function saveConsent(c: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(c))
    window.localStorage.setItem(SEEN_KEY, '1')
  } catch {
    // storage blocked: the choice still applies for this page view
  }
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] }
  const g: Gtag =
    w.gtag ??
    (function () {
      // eslint-disable-next-line prefer-rest-params
      ;(w.dataLayer = w.dataLayer || []).push(arguments)
    } as Gtag)
  g('consent', 'update', {
    analytics_storage: c.analytics ? 'granted' : 'denied',
    ad_storage: c.ads ? 'granted' : 'denied',
    ad_user_data: c.ads ? 'granted' : 'denied',
    ad_personalization: c.ads ? 'granted' : 'denied',
  })
  if (!c.ads) {
    // Opting out of ads also removes the saved ad click ID.
    try {
      window.localStorage.removeItem('lf_attribution')
    } catch {
      /* ignore */
    }
  }
}
