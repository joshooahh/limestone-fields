import AttributionCapture from '@/components/AttributionCapture'
import ConsentBanner from '@/components/ConsentBanner'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, Fraunces, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { client } from '@/sanity/lib/client'
import { urlForImage } from '@/sanity/lib/image'
import { seoSettingsQuery } from '@/sanity/queries'
import { DEFAULT_OG_IMAGE } from '@/lib/schema-constants'

import './globals.css'



const fraunces = Fraunces({

  subsets: ['latin'],

  variable: '--font-fraunces',

  display: 'swap',

})



const inter = Inter({

  subsets: ['latin'],

  variable: '--font-inter',

  display: 'swap',

})



const jetbrainsMono = JetBrains_Mono({

  subsets: ['latin'],

  variable: '--font-jetbrains',

  display: 'swap',

})



// Custom fonts
const abcDailySlab = localFont({
  src: [
    {
      path: './fonts/ABCDailySlab-RegularItalic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/ABCDailySlab-RegularItalic.woff',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-abc-daily-slab',
  display: 'swap',
})

const abcMarfa = localFont({
  src: [
    {
      path: './fonts/ABCMarfa-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/ABCMarfa-Light.woff',
      weight: '300',
      style: 'normal',
    },
  ],
  variable: '--font-abc-marfa',
  display: 'swap',
})

const abcMarfaMono = localFont({
  src: [
    {
      path: './fonts/ABCMarfaMono-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/ABCMarfaMono-Medium.woff',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-abc-marfa-mono',
  display: 'swap',
})

const messinaModern = localFont({
  src: [
    {
      path: './fonts/MessinaModernWeb-Book.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/MessinaModernWeb-Book.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-messina-modern',
  display: 'swap',
})

const ppKyoto = localFont({
  src: [
    {
      path: './fonts/PPKyoto-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/PPKyoto-Light.woff',
      weight: '300',
      style: 'normal',
    },
  ],
  variable: '--font-pp-kyoto',
  display: 'swap',
})



const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://limestonefields.com'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await client.fetch(seoSettingsQuery).catch(() => null)
  const ogImage = seo?.home?.ogImage?.asset
    ? urlForImage(seo.home.ogImage).width(1200).height(630).fit('crop').auto('format').url()
    : DEFAULT_OG_IMAGE

  const ogImages = [{ url: ogImage, width: 1200, height: 630, alt: 'Limestone Fields — Lake Limestone, TX' }]

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: 'Limestone Fields — Lakefront Cabins & Event Venue, Lake Limestone TX',
      template: '%s — Limestone Fields',
    },
    description:
      'Ten custom-built cabins on 16 acres at Lake Limestone, Texas. A lakefront retreat and event venue for rest, reflection, weddings, and private gatherings — 2 hours from Austin, Dallas, and Houston.',
    keywords: [
      'Lake Limestone cabins',
      'Texas lakefront retreat',
      'cabin rental Texas',
      'wedding venue Texas Hill Country',
      'private event venue Texas',
      'Lake Limestone wedding',
      'Texas cabin getaway',
      'Jewett TX lodging',
      'lakefront event venue Texas',
      'corporate retreat Texas',
    ],
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: SITE_URL,
      siteName: 'Limestone Fields',
      title: 'Limestone Fields — Lakefront Cabins & Event Venue, Lake Limestone TX',
      description:
        'Ten custom-built cabins on 16 acres at Lake Limestone, Texas. A lakefront retreat and event venue — 2 hours from Austin, Dallas, and Houston.',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Limestone Fields — Lakefront Cabins & Event Venue',
      description:
        'Ten custom-built cabins on 16 acres at Lake Limestone, Texas. Rest, reflection, weddings, and private gatherings.',
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: SITE_URL,
    },
  }
}



export default function RootLayout({

  children,

}: {

  children: React.ReactNode

}) {

  return (

    <html 

      lang="en" 

      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} ${abcDailySlab.variable} ${abcMarfa.variable} ${abcMarfaMono.variable} ${messinaModern.variable} ${ppKyoto.variable}`}

    >

      <head>
        {/* Consent Mode v2 default, set BEFORE Tag Manager loads. US: measurement and ads on unless the
            visitor opted out (lib/consent.ts); Europe/UK time zones: off until they accept. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
var eu=false;try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';eu=/^(Europe|Atlantic\\/(Reykjavik|Canary|Faroe|Madeira|Azores))\\//.test(tz)}catch(e){}
var c=null;try{c=JSON.parse(localStorage.getItem('lf_consent')||'null')}catch(e){}
var an=c?!!c.analytics:!eu,ad=c?!!c.ads:!eu;
gtag('consent','default',{analytics_storage:an?'granted':'denied',ad_storage:ad?'granted':'denied',ad_user_data:ad?'granted':'denied',ad_personalization:ad?'granted':'denied',wait_for_update:500});`,
          }}
        />
        {/* Google Tag Manager — GTM-5NBW8QT2. Raw inline script (not next/script)
            so it renders directly in <head>; Next still emits its own font
            preloads and metadata ahead of it, which is expected. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5NBW8QT2');`,
          }}
        />
      </head>

      <body className={abcMarfa.className}>

        {/* Google Tag Manager (noscript) — must be the first thing inside <body> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5NBW8QT2"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        {/*
          Cloudbeds Booking Engine — Immersive Experience 2.0.
          One script covers every embed type we use: <cb-book-now-button>,
          <cb-property-date-picker>, and <cb-accommodation-date-picker>
          (confirmed against Cloudbeds' current docs — an earlier draft of
          their Accommodation Date Picker article suggested a separate
          hotels.cloudbeds.com bundle with a data-island value; that's since
          been corrected/clarified to use this same script).
          beforeInteractive so the custom elements are registered before any
          page tries to use them. Not wired into any live button yet — see
          components/booking/CloudbedsBookButton.tsx and
          CloudbedsAccommodationCalendar.tsx.
          If a cookie-consent manager (CMP) is ever added to this site, add
          the matching "ignore" attribute here per Cloudbeds' CMP guidance
          (e.g. data-cookieconsent="ignore" for Cookiebot).
        */}
        <Script
          src="https://static1.cloudbeds.com/booking-engine/latest/static/js/immersive-experience/cb-immersive-experience.js"
          strategy="beforeInteractive"
        />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3NKQWWLYT9"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3NKQWWLYT9');
          `}
        </Script>

        <AttributionCapture />
        <ConsentBanner />
        {children}

      </body>

    </html>

  )

}
