'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/attribution'

/** Mounts once in the root layout; saves the ad click ID / utm_* from the landing URL. Renders nothing. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}
