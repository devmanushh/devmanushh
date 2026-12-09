'use client'

import type { MouseEvent, PointerEvent } from 'react'
import Link from 'next/link'
import { useRef, useState } from 'react'

import { DoodleAvatar } from '@/components/illustrations/characters/DoodleAvatar'
import { Doodle } from '@/components/illustrations/Doodle'
import { site } from '@/data/site'

import styles from './SignatureHeader.module.css'

type Point = { x: number; y: number }

function playOuch() {
  window.speechSynthesis.cancel()
  const voice = new SpeechSynthesisUtterance(site.signatureHeader.dragSound)
  voice.pitch = 1.4
  voice.rate = 1.5
  voice.volume = 0.35
  window.speechSynthesis.speak(voice)
}

export function SignatureHeader() {
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const startPoint = useRef<Point | null>(null)
  const didDrag = useRef(false)

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    startPoint.current = { x: event.clientX, y: event.clientY }
    didDrag.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!startPoint.current) return

    const x = event.clientX - startPoint.current.x
    const y = event.clientY - startPoint.current.y

    if (!didDrag.current && Math.hypot(x, y) < 5) return

    if (!didDrag.current) {
      didDrag.current = true
      setIsDragging(true)
      playOuch()
    }

    setOffset({ x, y })
  }

  function returnHome(event: PointerEvent<HTMLDivElement>) {
    if (!startPoint.current) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    startPoint.current = null
    setIsDragging(false)
    setOffset({ x: 0, y: 0 })
    window.setTimeout(() => {
      didDrag.current = false
    })
  }

  function preventNavigationAfterDrag(event: MouseEvent<HTMLAnchorElement>) {
    if (didDrag.current) event.preventDefault()
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div
          className={isDragging ? `${styles.card} ${styles.dragging}` : styles.card}
          style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(-0.2deg)` }}
          role="group"
          aria-label={site.signatureHeader.dragLabel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={returnHome}
          onPointerCancel={returnHome}
        >
          <div className={styles.topRow}>
            <div className={styles.identity}>
              <DoodleAvatar />
              <Link href="/" className={styles.name} onClick={preventNavigationAfterDrag}>
                {site.signatureHeader.firstName} <em>{site.signatureHeader.surname}</em>
              </Link>
            </div>
            <p className={styles.annotation}>
              <span aria-hidden="true" className={styles.star}>✦</span>
              {site.signatureHeader.annotation}
            </p>
          </div>
          <p className={styles.descriptor}>
            <Doodle type="home" size={17} />
            {site.signatureHeader.descriptor}
          </p>
        </div>
      </div>
    </header>
  )
}
