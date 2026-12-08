/**
 * Fires one dataLayer event when a buyout/event inquiry was actually accepted by
 * /api/buyout-inquiry (HTTP 2xx). Google Tag Manager's Custom Event trigger
 * `buyout_inquiry_submitted` drives the Google Ads and GA4 lead conversions.
 *
 * Why not a GTM Form Submission trigger: those pages also hold an availability
 * checker form, and GTM cannot tell a failed validation or a fetch error from a
 * sent inquiry, so it over-counted leads. No name, email or phone goes in here.
 */
export function trackInquirySubmitted(params: { eventType?: string; groupSize?: number; form: string }) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({
    event: 'buyout_inquiry_submitted',
    inquiry_form: params.form,
    inquiry_event_type: params.eventType || undefined,
    inquiry_group_size: Number.isFinite(params.groupSize) ? params.groupSize : undefined,
  })
}
