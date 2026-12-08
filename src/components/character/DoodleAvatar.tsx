'use client'

import { useState } from 'react'

import { site } from '@/content/site'

import styles from './DoodleAvatar.module.css'

// A compact SVG approximation for header-scale use; the full editorial cartoon stays in the hero.
export function DoodleAvatar() {
  const [isGreeting, setIsGreeting] = useState(false)

  return (
    <div className={styles.avatar}>
      <span className={isGreeting ? `${styles.greeting} ${styles.greetingVisible}` : styles.greeting} aria-hidden="true">
        {site.signatureHeader.avatarGreeting}
      </span>
      <button
        className={isGreeting ? `${styles.button} ${styles.isGreeting}` : styles.button}
        type="button"
        aria-label={site.signatureHeader.avatarLabel}
        aria-pressed={isGreeting}
        onClick={() => setIsGreeting((isOpen) => !isOpen)}
      >
        <svg viewBox="0 0 92 72" aria-hidden="true">
          <g className={styles.head}>
            <path className={styles.hair} d="M24 28c-3-11 4-21 17-22 2-5 10-6 14-1 10-1 18 7 15 19-2-6-4-8-8-10-3 3-9 2-13-1-4 4-11 5-18 4-1 5-3 8-7 11Z" />
            <path className={styles.face} d="M27 27c0-11 8-18 19-18s19 7 19 18v10c0 11-8 19-19 19s-19-8-19-19Z" />
            <path className={styles.fringe} d="M27 28c1-11 8-19 20-19 10 0 17 6 18 16-5-1-9-6-10-10-7 5-17 4-24 0-1 5-2 8-4 13Z" />
            <g className={styles.eyes}>
              <circle cx="38" cy="32" r="1.8" />
              <circle cx="54" cy="32" r="1.8" />
            </g>
            <g className={styles.glasses}>
              <rect x="31" y="26" width="13" height="11" rx="4.5" />
              <rect x="48" y="26" width="13" height="11" rx="4.5" />
              <path d="M44 31.5h4M31 30l-5-2m35 2 5-2" />
            </g>
            <path className={styles.nose} d="m47 34-1 5 3 1" />
            <path className={styles.beard} d="M35 42c2 8 7 11 12 11s10-3 12-11c-3 5-7 7-12 7s-9-2-12-7Z" />
            <path className={styles.mouth} d="M42 43c3 2 6 2 9 0" />
          </g>
          <path className={styles.shirt} d="M33 54c4-2 7-3 13-3s10 1 14 3l7 16H25z" />
          <path className={styles.collar} d="m38 52 8 8 8-8" />
          <g className={styles.waveArm}>
            <path className={styles.arm} d="M58 56c10-1 13-8 16-13" />
            <path className={styles.hand} d="M74 44c1-3 2-5 3-6m-2 7 3-5m-2 6 4-4m-2 5 4-2" />
          </g>
          <path className={styles.arm} d="M34 56c-8 2-11-1-14-5" />
          <path className={styles.hand} d="M20 51c-2-1-4-3-5-5m6 4-4-4m5 3-3-5" />
          <g className={styles.handsOnLine}>
            <path className={styles.hand} d="M32 58c2-2 5-2 7 0v3h-7zM53 58c2-2 5-2 7 0v3h-7z" />
          </g>
        </svg>
      </button>
    </div>
  )
}
