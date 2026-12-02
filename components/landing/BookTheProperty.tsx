import PropertyDateSearch from '@/components/booking/PropertyDateSearch'
import { CABIN_FROM_RATES, FULL_PROPERTY_SLEEPS, FULL_PROPERTY_MIN_NIGHTS } from '@/lib/cloudbeds'
import { EYEBROW, H2 } from '@/components/landing/blocks'

const money = (n: number) => `$${n.toLocaleString('en-US')}`

/**
 * Prices and a whole-property date search, for the group landing pages
 * (reunions, weddings, retreats). Guests see what it costs and can book the
 * whole place on the spot; the inquiry form below stays for anyone who wants
 * to talk first. Rates come from CABIN_FROM_RATES (lib/cloudbeds.ts); the
 * search shows live nightly rates for the picked dates when the concierge
 * lookup is up, and otherwise hands off to Cloudbeds with the dates filled in.
 */
export default function BookTheProperty({
  eyebrow = 'Prices and dates',
  title,
  intro,
  note,
}: {
  eyebrow?: string
  title: string
  intro: string
  /** Optional line under the search, e.g. what happens after booking. */
  note?: string
}) {
  const weekday = CABIN_FROM_RATES.fullProperty
  const weekend = CABIN_FROM_RATES.fullPropertyWeekend
  const perPerson = Math.round(weekend / FULL_PROPERTY_SLEEPS)

  return (
    <section id="book" className="scroll-mt-20 bg-[#F7E7D5] py-20 md:py-28">
      <div className="container mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className={`${EYEBROW} mb-4 text-[#253136]/60`}>{eyebrow}</p>
          <h2 className={`${H2} mb-5`}>{title}</h2>
          <p className="mx-auto max-w-2xl text-[18px] leading-[1.6] text-[#253136]/80">{intro}</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-[#253136]/10 bg-[#253136]/10 sm:grid-cols-3">
          {[
            [money(weekday), 'a night, Sunday to Thursday'],
            [money(weekend), 'a night, Friday and Saturday'],
            [`About ${money(perPerson)}`, `a person a night, with all ${FULL_PROPERTY_SLEEPS} beds full on a weekend`],
          ].map(([figure, label]) => (
            <div key={label} className="bg-[#f7f2e4] px-6 py-6 text-center">
              <p className="font-headline text-[30px] leading-none text-[#253136] md:text-[34px]">{figure}</p>
              <p className="mt-2 text-[14px] leading-snug text-[#253136]/65">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[14px] text-[#253136]/60">
          The whole property: all ten cabins, the barn and its kitchens, and the lakefront, for your group alone.{' '}
          {FULL_PROPERTY_MIN_NIGHTS}-night minimum. Exact prices for your dates show below and on the booking page.
        </p>

        <div className="mx-auto mt-10 max-w-3xl">
          <PropertyDateSearch propertyOnly inquiryHref="#inquire" />
        </div>

        {note && <p className="mx-auto mt-6 max-w-2xl text-center text-[16px] leading-[1.6] text-[#253136]/75">{note}</p>}
        <p className="mt-6 text-center text-[15px] text-[#253136]/65">
          Rather talk it through first?{' '}
          <a href="#inquire" className="underline underline-offset-4 hover:text-[#253136]">
            Send us a note
          </a>{' '}
          and we&rsquo;ll reply within two business days.
        </p>
      </div>
    </section>
  )
}
