'use client'

import Image from 'next/image'
import type { CSSProperties } from 'react'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { heroEditorialDoodles, homeSectionDoodles } from '@/content/doodles'
import { site } from '@/content/site'
import type { DoodlePlacement, EditorialDoodlePlacement } from '@/types/doodles'

import { Doodle } from './Doodle'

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
  className?: string
}

function PlacedDoodle({ doodle, className = '' }: PlacementProps) {
  return (
    <span
      className={`placed-doodle ${className}`}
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

function EditorialDoodle({ doodle }: { doodle: EditorialDoodlePlacement }) {
  return (
    <span
      className={`editorial-doodle editorial-doodle--${doodle.id}`}
      style={{
        '--editorial-doodle-x': doodle.x,
        '--editorial-doodle-y': doodle.y,
        '--editorial-doodle-width': doodle.width,
        '--editorial-doodle-rotate': `${doodle.rotate}deg`,
      } as CSSProperties}
    >
      <Image src={doodle.src} alt="" width={1536} height={1024} sizes="(max-width: 760px) 0px, 18vw" />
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
      <div className="doodle-world__editorial-ornaments" aria-hidden="true">
        {heroEditorialDoodles.map((doodle) => <EditorialDoodle key={doodle.id} doodle={doodle} />)}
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

type JourneyDividerProps = {
  journey: 'flight' | 'rail'
}

export function JourneyDivider({ journey }: JourneyDividerProps) {
  const isFlight = journey === 'flight'

  return (
    <div className={`journey-divider journey-divider--${journey}`} aria-hidden="true">
      <svg viewBox="0 0 1200 160" preserveAspectRatio="none">
        <path d={isFlight ? 'M0 100C180 10 280 160 460 85s230-90 360-12 210 33 380-75' : 'M0 110C210 65 300 128 500 104s390-55 700-7'} />
      </svg>
      <Doodle type={isFlight ? 'airplane' : 'train'} size={isFlight ? 54 : 68} className="journey-divider__lead" />
      <Doodle type={isFlight ? 'cloud' : 'mountain'} size={isFlight ? 35 : 49} className="journey-divider__detail" />
    </div>
  )
}

