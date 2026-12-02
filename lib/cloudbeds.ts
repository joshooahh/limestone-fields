/**
 * Cloudbeds Booking Engine — Immersive Experience 2.0 configuration.
 *
 * Docs: https://myfrontdesk.cloudbeds.com/hc/en-us/articles/32048321731739
 *
 * This is config only — see components/booking/CloudbedsBookButton.tsx for
 * the actual embed. Cloudbeds is the only booking engine on the site; the
 * previous Hostaway components were removed Sep 20, 2026.
 */

/** From the Booking Engine link: https://us2.cloudbeds.com/reservation/{PROPERTY_CODE} */
export const CLOUDBEDS_PROPERTY_CODE = 'N1pYag'

/**
 * "Accommodation Abbreviation" (Code) values from the Cloudbeds PMS room
 * type table. Used as the `room_type` search param so a "Book Now" button on
 * a specific cabin page opens the popup pre-filtered to the right type(s).
 *
 * Physical types (bookable directly):
 *   Standard Cabin            C    max occupancy 2, 6 units
 *   Standard Accessible Cabin CA   max occupancy 2, 1 unit
 *   Cabin Suite               CS   max occupancy 4, 3 units
 *
 * Virtual types (Cloudbeds-generated combinations of the physical cabins,
 * surfaced automatically when a search's occupancy needs more than one
 * cabin — not something we link to directly):
 *   Two Standard Cabins       TWO  max occupancy 4
 *   Two Cabin Suites          TWO  max occupancy 8  (⚠ same code as above —
 *                                  flagged back to Josh, likely needs a
 *                                  distinct code in Cloudbeds)
 *   Three Cabin Suites        TRE  max occupancy 12
 *   Reset                     RST  (housekeeping/out-of-service block —
 *                                  intentionally never referenced here)
 */
export const CLOUDBEDS_ROOM_TYPES = {
  /** Standard Cabin page — includes the accessible unit so it doesn't get hidden from that search. */
  standardCabin: 'C;CA',
  /** Cabin Suite page. */
  cabinSuite: 'CS',
} as const

/**
 * Numeric Room Type IDs (`rid`) from Cloudbeds Settings > Property >
 * Accommodations. These are a *different* identifier than the abbreviation
 * codes above — used by <cb-accommodation-date-picker> (the per-room-type
 * calendar embed on /stay), not the popup Book Now button.
 */
export const CLOUDBEDS_ROOM_TYPE_IDS = {
  standardCabin: '245506389131456',
  /** Not used on /stay yet (only 3 calendars were requested) — kept here in case a dedicated accessible-cabin calendar is wanted later. */
  standardAccessibleCabin: '249798235385984',
  cabinSuite: '249802008461504',
  fullProperty: '252597914378432',
} as const

/** Minimum stay for the whole property (nights). Rates and availability live in Cloudbeds. */
export const FULL_PROPERTY_MIN_NIGHTS = 2

const CLOUDBEDS_ENGINE_BASE = `https://us2.cloudbeds.com/en/reservation/${CLOUDBEDS_PROPERTY_CODE}/`

/**
 * Hosted booking-engine link for a stay. Defaults to the whole property
 * (Full Property room type) — the site's default ask. Pass
 * `wholeProperty: false` for a search across single cabins, which lists the
 * three cabin types first. No prices are hardcoded here; Cloudbeds owns them.
 */
export function cloudbedsBookingUrl(opts: {
  checkin: string
  checkout: string
  guests?: number
  wholeProperty?: boolean
}): string {
  const { checkin, checkout, guests = 1, wholeProperty = true } = opts
  const params = new URLSearchParams({
    currency: 'usd',
    checkin,
    checkout,
    guests: String(guests),
  })
  if (wholeProperty) {
    params.set('accommodation_types', CLOUDBEDS_ROOM_TYPE_IDS.fullProperty)
  } else {
    // The hosted engine lists these types first (semicolon-separated) but
    // still shows the rest below, so single cabins lead and Full Property follows.
    params.set(
      'accommodation_types',
      [
        CLOUDBEDS_ROOM_TYPE_IDS.standardCabin,
        CLOUDBEDS_ROOM_TYPE_IDS.standardAccessibleCabin,
        CLOUDBEDS_ROOM_TYPE_IDS.cabinSuite,
      ].join(';')
    )
  }
  return `${CLOUDBEDS_ENGINE_BASE}?${params.toString()}`
}

/** YYYY-MM-DD in the browser's local time zone. */
export function toDateParam(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function addDaysToParam(param: string, n: number): string {
  const [y, m, d] = param.split('-').map(Number)
  return toDateParam(new Date(y, m - 1, d + n))
}

/** Starting dates for a search: the first Friday at least a week out, for the minimum stay. Browser-only (uses local time). */
export function defaultStayDates(nights = FULL_PROPERTY_MIN_NIGHTS): { checkin: string; checkout: string } {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  while (d.getDay() !== 5) d.setDate(d.getDate() + 1)
  const checkin = toDateParam(d)
  return { checkin, checkout: addDaysToParam(checkin, nights) }
}

/**
 * "From" nightly rates shown on cabin cards (/stay, /book) so guests see a
 * price before the booking engine. These are the lowest standard (weekday)
 * rates in Cloudbeds, read from the live booking engine on 2026-11-24 for
 * Dec 8–10 ($338 / $458 / $3,740 for two nights), and they match the
 * Oct–Jan rate grid. Cloudbeds still owns every real price: update these
 * whenever the base weekday rates change.
 */
export const CABIN_FROM_RATES = {
  standardCabin: 169,
  cabinSuite: 229,
  fullProperty: 1870,
  /** Friday and Saturday nights: $4,280 for Feb 5–7, 2027, read 2026-12-02. */
  fullPropertyWeekend: 2140,
} as const

/** Whole-property sleeping capacity, for "per person" math on the group pages. */
export const FULL_PROPERTY_SLEEPS = 26

export function fromRateLabel(rate: number): string {
  return `From $${rate.toLocaleString('en-US')}/night`
}
