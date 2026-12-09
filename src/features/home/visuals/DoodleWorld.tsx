'use client'

import type { CSSProperties } from 'react'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { heroDoodles, homeSectionDoodles } from '@/data/doodles'
import { site } from '@/data/site'
import type { DoodlePlacement } from '@/types/doodles'

import { Doodle } from '@/components/illustrations/Doodle'

function subscribeToLocalTime(onStoreChange: () => void) {
  const timer = window.setInterval(onStoreChange, 60_000)
  return () => window.clearInterval(timer)
}

function getLocalHour() {
  return new Date().getHours()
}

function getServerHour() {
  return 12
}

type PlacementProps = {
  doodle: DoodlePlacement
}

function PlacedDoodle({ doodle }: PlacementProps) {
  return (
    <span
      className="placed-doodle"
      style={{
        '--doodle-x': doodle.x,
        '--doodle-y': doodle.y,
        '--doodle-rotate': `${doodle.rotate ?? 0}deg`,
      } as CSSProperties}
    >
      <Doodle type={doodle.type} size={doodle.size} />
    </span>
  )
}

export function HeroDoodleWorld() {
  const [openMessage, setOpenMessage] = useState<number | 'door' | null>(null)
  const hour = useSyncExternalStore(subscribeToLocalTime, getLocalHour, getServerHour)
  const isNight = hour < 6 || hour >= 19

  useEffect(() => {
    if (openMessage === null) return

    const timeout = window.setTimeout(() => setOpenMessage(null), 6_500)
    return () => window.clearTimeout(timeout)
  }, [openMessage])

  function messageFor(target: number | 'door') {
    return target === 'door' ? site.discoveries.doorMessage : site.discoveries.notes[target]
  }

  return (
    <div className="doodle-world" aria-label={site.discoveries.label}>
      <div className="doodle-world__hero-ornaments" aria-hidden="true">
        {heroDoodles.map((doodle, index) => (
          <PlacedDoodle key={`${doodle.type}-${index}`} doodle={doodle} />
        ))}
      </div>

      <p className="doodle-world__time" aria-label={isNight ? site.discoveries.night : site.discoveries.day}>
        <Doodle type={isNight ? 'planet' : 'sun'} size={23} />
        <span>{isNight ? 'night notes' : 'day notes'}</span>
      </p>

      {site.discoveries.notes.map((note, index) => (
        <button
          key={note}
          className={`doodle-world__note doodle-world__note--${index + 1}`}
          type="button"
          aria-expanded={openMessage === index}
          onClick={() => setOpenMessage(openMessage === index ? null : index)}
        >
          <Doodle type="note" size={23} />
          <span>note {index + 1}</span>
        </button>
      ))}

      <button
        className="doodle-world__door"
        type="button"
        aria-label={openMessage === 'door' ? site.discoveries.doorOpen : site.discoveries.door}
        aria-expanded={openMessage === 'door'}
        onClick={() => setOpenMessage(openMessage === 'door' ? null : 'door')}
      >
        <Doodle type="door" size={32} />
      </button>

      {openMessage !== null ? (
        <div className="doodle-toast" role="status" aria-live="polite">
          <span className="doodle-toast__mark" aria-hidden="true">
            <Doodle type={openMessage === 'door' ? 'door' : 'note'} size={25} />
          </span>
          <div className="doodle-toast__copy">
            <p>{site.discoveries.toastLabel}</p>
            <span>{messageFor(openMessage)}</span>
          </div>
          <button type="button" onClick={() => setOpenMessage(null)} aria-label={site.discoveries.dismissToast}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      ) : null}
    </div>
  )
}

type HomeSectionDoodlesProps = {
  section: keyof typeof homeSectionDoodles
}

export function HomeSectionDoodles({ section }: HomeSectionDoodlesProps) {
  return (
    <div className="home-section-doodles" aria-hidden="true">
      {homeSectionDoodles[section].map((doodle, index) => (
        <PlacedDoodle key={`${section}-${doodle.type}-${index}`} doodle={doodle} />
      ))}
    </div>
  )
}


