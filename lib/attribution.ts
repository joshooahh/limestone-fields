/**
 * First-touch ad attribution. Google appends ?gclid=... to the landing URL only; as soon as a
 * visitor clicks to another page the ID is gone. We save it once on arrival (first-party,
 * 90 days, same window Google Ads uses for click-through conversions) so every inquiry form can
 * attach it, and Ads conversions can later be matched to real inquiries.
 */
import { adsAllowed } from './consent'

const KEY = 'lf_attribution'
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000
const CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid']

interface Stored {
  t: number
  landing: string
  params: Record<string, string>
  ref: string
}

function read(): Stored | null {
  try {
    if (typeof window !== 'undefined' && !adsAllowed()) return null
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const s = JSON.parse(raw) as Stored
    return Date.now() - s.t > MAX_AGE_MS ? null : s
  } catch {
    return null
  }
}

/** Call once per page load. Stores a new touch only when the URL carries a click ID or utm_*; otherwise keeps what's there. */
export function captureAttribution() {
  if (typeof window === 'undefined') return
  // Saved click IDs are advertising data: skip when the visitor has opted out (or is in an opt-in region and has not accepted).
  if (!adsAllowed()) return
  try {
    const params = new URLSearchParams(window.location.search)
    const found: Record<string, string> = {}
    params.forEach((v, k) => {
      if (k.startsWith('utm_') || CLICK_IDS.includes(k)) found[k] = v.slice(0, 200)
    })
    const hasNew = Object.keys(found).length > 0
    const existing = read()
    if (hasNew) {
      window.localStorage.setItem(
        KEY,
        JSON.stringify({ t: Date.now(), landing: window.location.pathname, params: found, ref: document.referrer || '' } satisfies Stored),
      )
    } else if (!existing) {
      window.localStorage.setItem(
        KEY,
        JSON.stringify({ t: Date.now(), landing: window.location.pathname, params: {}, ref: document.referrer || '' } satisfies Stored),
      )
    }
  } catch {
    // storage blocked: attribution is best-effort
  }
}

/** Lead source string stored on the inquiry: landing path, click ID + utm_*, referrer, and the page the form was on. */
export function leadSource(): string {
  if (typeof window === 'undefined') return ''
  const s = read()
  const live = new URLSearchParams(window.location.search)
  const params: Record<string, string> = { ...(s?.params ?? {}) }
  live.forEach((v, k) => {
    if (k.startsWith('utm_') || CLICK_IDS.includes(k)) params[k] = v.slice(0, 200)
  })
  const parts = [s?.landing ?? window.location.pathname, ...Object.entries(params).map(([k, v]) => `${k}=${v}`)]
  const ref = s?.ref ?? document.referrer
  if (ref) parts.push(`ref=${ref}`)
  if (s && s.landing !== window.location.pathname) parts.push(`form=${window.location.pathname}`)
  return parts.join(' ').slice(0, 500)
}
