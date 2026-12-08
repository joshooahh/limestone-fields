'use client'

import { useEffect, useState } from 'react'
import { SEEN_KEY, currentConsent, isOptInRegion, saveConsent, type Consent } from '@/lib/consent'

/**
 * Low-profile cookie notice. Small corner card, not a wall: in the US it only informs and offers
 * "Manage preferences" (measurement and ads are on unless the visitor turns them off). In
 * Europe/UK time zones it asks first. The footer's "Cookie preferences" link reopens the panel.
 */
export default function ConsentBanner() {
  const [show, setShow] = useState(false)
  const [panel, setPanel] = useState(false)
  const [optIn, setOptIn] = useState(false)
  const [choice, setChoice] = useState<Consent>({ analytics: true, ads: true })

  useEffect(() => {
    const eu = isOptInRegion()
    setOptIn(eu)
    setChoice(currentConsent())
    let seen = false
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === '1'
    } catch {
      /* ignore */
    }
    if (!seen) setShow(true)
    const open = () => {
      setChoice(currentConsent())
      setPanel(true)
      setShow(true)
    }
    window.addEventListener('lf:open-consent', open)
    return () => window.removeEventListener('lf:open-consent', open)
  }, [])

  if (!show) return null

  const close = () => {
    try {
      window.localStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* ignore */
    }
    setShow(false)
    setPanel(false)
  }
  const save = (c: Consent) => {
    saveConsent(c)
    setShow(false)
    setPanel(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-3 left-3 right-3 z-40 max-w-[22rem] rounded-md bg-[#253136]/95 px-4 py-3 text-xs leading-relaxed text-[#e8e4dc] shadow-lg sm:right-auto"
    >
      {!panel ? (
        <div className="flex items-start gap-3">
          <p className="flex-1">
            {optIn ? 'We would like to use cookies to measure the site and our ads. ' : 'We use cookies to measure the site and our ads. '}
            <button type="button" onClick={() => setPanel(true)} className="underline underline-offset-2 hover:text-white">
              Manage preferences
            </button>
          </p>
          {optIn ? (
            <button
              type="button"
              onClick={() => save({ analytics: true, ads: true })}
              className="shrink-0 rounded border border-[#e8e4dc]/40 px-2 py-1 hover:bg-[#e8e4dc]/10"
            >
              Accept
            </button>
          ) : (
            <button type="button" onClick={close} aria-label="Dismiss" className="shrink-0 px-1 text-base leading-none hover:text-white">
              ×
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="font-medium">Cookie preferences</p>
          <p className="text-[#e8e4dc]/80">Essential cookies keep the site and booking working and are always on.</p>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={choice.analytics}
              onChange={(e) => setChoice({ ...choice, analytics: e.target.checked })}
              className="mt-0.5"
            />
            <span>
              <span className="block">Measurement</span>
              <span className="text-[#e8e4dc]/70">Helps us see which pages are useful (Google Analytics).</span>
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input type="checkbox" checked={choice.ads} onChange={(e) => setChoice({ ...choice, ads: e.target.checked })} className="mt-0.5" />
            <span>
              <span className="block">Advertising</span>
              <span className="text-[#e8e4dc]/70">Lets us tell which ads led to an inquiry (Google Ads).</span>
            </span>
          </label>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => save(choice)} className="rounded border border-[#e8e4dc]/40 px-2 py-1 hover:bg-[#e8e4dc]/10">
              Save
            </button>
            <button type="button" onClick={close} className="text-[#e8e4dc]/70 underline underline-offset-2 hover:text-white">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
