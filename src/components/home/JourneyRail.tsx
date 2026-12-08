'use client'

import { useSyncExternalStore, type KeyboardEvent } from 'react'

import { journeyRailCopy } from '@/content/chapters'

type Point = { x: number; y: number }

function baselineY(x: number) {
  return 625 + 16 * Math.sin((x - 200) / 200) + 7 * Math.sin((x - 30) / 90)
}

function toPoints(points: Point[]) {
  return points.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

const baselineXs = Array.from({ length: 94 }, (_, index) => -30 + index * 18)
const upperRail = toPoints(baselineXs.map((x) => ({ x, y: baselineY(x) - 5 })))
const lowerRail = toPoints(baselineXs.map((x) => ({ x, y: baselineY(x) + 5 })))
const trackShadow = toPoints(baselineXs.map((x) => ({ x, y: baselineY(x) + 19 })))
const baselineTies = Array.from({ length: 61 }, (_, index) => 4 + index * 27)
const trainMotionPath = `M${toPoints(Array.from({ length: 111 }, (_, index) => {
  const x = -180 + index * 18
  return { x, y: baselineY(x) }
}))
  .replaceAll(' ', 'L')}`

const stationX = 1090
const stationY = baselineY(stationX)
const trainDurationSeconds = 47
const stationProgress = (stationX + 180) / 1980
const stationArrivalTime = 0.6
const stationDepartureTime = stationArrivalTime + 2 / trainDurationSeconds

function RailwayStation() {
  return (
    <g className="journey-rail__station" transform={`translate(${stationX - 118} ${stationY - 188})`} aria-hidden="true">
      <path className="journey-rail__station-platform" d="M0 182h240M13 176h214" />
      <path className="journey-rail__station-building" d="M34 176V76h138v100Z" />
      <path className="journey-rail__station-roof" d="m12 80 91-61 91 61Z" />
      <path className="journey-rail__station-roof" d="M146 50V24h17v38" />
      <path className="journey-rail__station-door" d="M91 176v-50h29v50M56 108h20v24H56Zm72 0h20v24h-20Z" />
      <circle className="journey-rail__station-clock" cx="104" cy="76" r="13" />
      <path className="journey-rail__station-clock-hands" d="M104 76V68m0 8 6 4" />
      <path className="journey-rail__station-sign" d="M204 176V98m-17 0h35v20h-35Z" />
      <path className="journey-rail__station-smoke" d="M158 20c11-8 7-19 0-24m14 22c11-8 7-18 0-23" />
    </g>
  )
}

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  mediaQuery.addEventListener('change', onStoreChange)
  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

function getReducedMotionPreference() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getServerReducedMotionPreference() {
  return false
}

function playTrainSound() {
  const AudioContextConstructor = window.AudioContext
  if (!AudioContextConstructor) return

  const audio = new AudioContextConstructor()
  const now = audio.currentTime
  const gain = audio.createGain()
  const horn = audio.createOscillator()

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.1, now + 0.08)
  gain.gain.setValueAtTime(0.1, now + 1.22)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5)
  horn.type = 'sine'
  horn.frequency.setValueAtTime(480, now)
  horn.frequency.linearRampToValueAtTime(560, now + 0.25)
  horn.frequency.setValueAtTime(560, now + 1.15)
  horn.frequency.linearRampToValueAtTime(510, now + 1.5)
  horn.connect(gain)
  gain.connect(audio.destination)
  horn.start(now)
  horn.stop(now + 1.5)

  window.setTimeout(() => void audio.close(), 1_700)
}

export function JourneyRail() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    getServerReducedMotionPreference,
  )

  function handleTrainKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      playTrainSound()
    }
  }

  return (
    <section className="journey-rail" aria-label={journeyRailCopy.label}>
      <svg className="journey-rail__illustration" viewBox="0 365 1600 355" aria-label={journeyRailCopy.illustrationAlt}>
        <polyline className="journey-rail__ground" points={trackShadow} />

        <polyline className="journey-rail__rail" points={upperRail} />
        <polyline className="journey-rail__rail" points={lowerRail} />
        <g className="journey-rail__sleepers" aria-hidden="true">
          {baselineTies.map((x) => {
            const y = baselineY(x)
            return <line key={x} x1={x} y1={y - 15} x2={x} y2={y + 15} />
          })}
        </g>

        <RailwayStation />

        <g className="journey-rail__birds" aria-hidden="true">
          <path d="M1010 285c9-11 19-11 28 0 9-11 19-11 28 0" />
          <path d="M1060 245c8-10 18-10 26 0 8-10 18-10 26 0" />
        </g>

        <g
          className="journey-rail__train-motion"
          transform={prefersReducedMotion ? `translate(350 ${baselineY(350)})` : undefined}
          role="button"
          tabIndex={0}
          aria-label={journeyRailCopy.trainHornLabel}
          onClick={playTrainSound}
          onKeyDown={handleTrainKeyDown}
        >
          {prefersReducedMotion ? null : (
            <animateMotion
              path={trainMotionPath}
              dur={`${trainDurationSeconds}s`}
              rotate="auto"
              repeatCount="indefinite"
              calcMode="linear"
              keyPoints={`0;${stationProgress};${stationProgress};1`}
              keyTimes={`0;${stationArrivalTime};${stationDepartureTime};1`}
            />
          )}
          <g className="journey-rail__train" transform="translate(-28 -84)">
            <path className="journey-rail__smoke" d="M88 22c26-14 30-34 17-47-13-13-3-27 16-33" />
            <path className="journey-rail__smoke" d="M106 4c13-11 11-25 2-33" />
            <rect x="0" y="35" width="84" height="39" rx="8" />
            <path d="M74 74h62V45c0-11-9-20-20-20H89v49Z" />
            <path d="M13 35V21h28v14M91 25V10h15v15" />
            <rect x="13" y="43" width="27" height="19" rx="3" />
            <rect x="49" y="43" width="24" height="19" rx="3" />
            <rect x="95" y="36" width="24" height="20" rx="3" />
            <path d="M-7 74h151l8 9H-12Z" />
            <circle cx="28" cy="84" r="13" />
            <circle cx="105" cy="84" r="13" />
            <circle cx="28" cy="84" r="5" />
            <circle cx="105" cy="84" r="5" />
            <path d="M137 54h17M151 49v10" />
          </g>
        </g>

        <g className="journey-rail__specks" aria-hidden="true">
          <circle cx="228" cy="675" r="2.5" />
          <circle cx="240" cy="682" r="2" />
          <circle cx="252" cy="671" r="2.4" />
          <circle cx="560" cy="688" r="2.3" />
          <circle cx="574" cy="696" r="2" />
          <circle cx="589" cy="686" r="2.4" />
          <circle cx="1474" cy="686" r="2.3" />
          <circle cx="1488" cy="694" r="2" />
        </g>
      </svg>
    </section>
  )
}
