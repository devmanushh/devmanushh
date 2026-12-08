import Image from 'next/image'

export function HikingJourney() {
  return (
    <section className="hiking-journey" aria-label="An illustrated hiker following an uphill path">
      <Image
        className="hiking-journey__image"
        src="/images/illustrations/hiking-journey.png"
        alt="A hand-drawn hiker walking along a winding uphill path through green hills."
        width={2149}
        height={732}
        sizes="(max-width: 480px) 215vw, (max-width: 760px) 170vw, 100vw"
      />
    </section>
  )
}
