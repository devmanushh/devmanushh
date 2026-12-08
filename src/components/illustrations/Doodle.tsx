import type { DoodleName } from '@/types/doodles'
import type { ReactNode } from 'react'

type DoodleProps = {
  type: DoodleName
  size?: number
  title?: string
  className?: string
}

function Lines({ children }: { children: ReactNode }) {
  return <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{children}</g>
}

function Drawing({ type }: { type: DoodleName }) {
  switch (type) {
    case 'airplane': return <Lines><path d="m3 12 18-8-6.3 16-3.1-6.1z" /><path d="m11.6 13.9 4-3.9" /></Lines>
    case 'balloon': return <Lines><path d="M12 3c-4 0-6 3-6 6 0 4 3 6 6 8 3-2 6-4 6-8 0-3-2-6-6-6Z" /><path d="M10 18h4m-3 0-1 3m3-3 1 3" /></Lines>
    case 'backpack': return <Lines><path d="M7 20V8a5 5 0 0 1 10 0v12z" /><path d="M9 8V6a3 3 0 0 1 6 0v2M7 12h10M10 16h4" /></Lines>
    case 'bicycle': return <Lines><circle cx="6" cy="17" r="3.5" /><circle cx="18" cy="17" r="3.5" /><path d="m6 17 4-8h3l2 8m-5-8 4 8m-5-8H7m6 0h3" /></Lines>
    case 'bird': return <Lines><path d="M3 13c3-5 6-3 9 0 3-3 6-5 9 0" /></Lines>
    case 'book': return <Lines><path d="M4 5.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 8-2.5v13A4.5 4.5 0 0 0 12 21a4.5 4.5 0 0 0-8-2.5zM12 8v13" /></Lines>
    case 'brush': return <Lines><path d="m5 19 10-10 4 4L9 23H5zM14 6l1.5-3 3.5 3-3 1.5" /></Lines>
    case 'butterfly': return <Lines><path d="M12 11c-4-7-9-5-7 0 1 3 5 3 7 1m0-1c4-7 9-5 7 0-1 3-5 3-7 1M12 11v8" /></Lines>
    case 'camera': return <Lines><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7 9.5 4h5L16 7" /><circle cx="12" cy="13.5" r="3.5" /></Lines>
    case 'cloud': return <Lines><path d="M5 18h13a3.5 3.5 0 0 0 .4-7A5.3 5.3 0 0 0 8.2 9 4.5 4.5 0 0 0 5 18Z" /></Lines>
    case 'coffee': return <Lines><path d="M5 7h11v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9h2a2 2 0 0 1 0 4h-2M8 4c-1 1 1 2 0 3m4-3c-1 1 1 2 0 3" /></Lines>
    case 'compass': return <Lines><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z" /></Lines>
    case 'circuit': return <Lines><path d="M4 6h6v4h4v-4h6M4 18h5v-4h6v4h5" /><circle cx="4" cy="6" r="1.5" /><circle cx="20" cy="6" r="1.5" /><circle cx="4" cy="18" r="1.5" /><circle cx="20" cy="18" r="1.5" /></Lines>
    case 'clock': return <Lines><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></Lines>
    case 'door': return <Lines><path d="M6 21V4h11v17M6 21h13M13 13h.1" /><path d="m8 4 7-2v19" /></Lines>
    case 'flower': return <Lines><path d="M12 21v-7M12 14c-7 0-7-8-2-7-1-5 7-5 6 0 5-1 5 7-2 7Z" /><circle cx="12" cy="10" r="2" /></Lines>
    case 'flag': return <Lines><path d="M6 21V4m0 1c5-3 7 3 12 0v8c-5 3-7-3-12 0" /></Lines>
    case 'gamepad': return <Lines><path d="M7 9h10c4 0 5 8 3 10-2 2-4-2-5-3H9c-1 1-3 5-5 3-2-2-1-10 3-10Z" /><path d="M8 12v4m-2-2h4m7-1h.1m2 2h.1" /></Lines>
    case 'gear': return <Lines><path d="m10 3 .7 2.2a7 7 0 0 1 2.6 0L14 3l2 1.2-.8 2a7 7 0 0 1 1.8 1.8l2-.8L20.2 9l-2.2.7a7 7 0 0 1 0 2.6l2.2.7-1.2 2-2-.8a7 7 0 0 1-1.8 1.8l.8 2-2 1.2-.7-2.2a7 7 0 0 1-2.6 0L10 19l-2-1.2.8-2A7 7 0 0 1 7 14l-2 .8-1.2-2 2.2-.7a7 7 0 0 1 0-2.6L3.8 8.8 5 6.8l2 .8A7 7 0 0 1 8.8 6l-.8-2z" /><circle cx="12" cy="11" r="3" /></Lines>
    case 'globe': return <Lines><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17m0-17c-3 3-3 14 0 17" /></Lines>
    case 'headphones': return <Lines><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14v4h4v-5H5m11 0h3v5h-4" /></Lines>
    case 'home': return <Lines><path d="m3 11 9-7 9 7v9H3zM9 20v-6h6v6" /></Lines>
    case 'kite': return <Lines><path d="m12 3 6 7-6 8-6-8zM12 18c0 2 2 2 1 4m-1-2-2 1" /></Lines>
    case 'laptop': return <Lines><rect x="5" y="5" width="14" height="11" rx="1" /><path d="M3 19h18M9 19l1-2h4l1 2" /></Lines>
    case 'letter': return <Lines><rect x="3" y="6" width="18" height="13" rx="1" /><path d="m4 8 8 6 8-6" /></Lines>
    case 'leaf': return <Lines><path d="M20 4C9 4 4 9 4 18c9 0 14-5 16-14ZM5 17l10-9" /></Lines>
    case 'lightbulb': return <Lines><path d="M8 15c-4-4-1-10 4-10s8 6 4 10v3H8zM9 21h6M10 18h4" /></Lines>
    case 'magnify': return <Lines><circle cx="10" cy="10" r="5.5" /><path d="m14 14 6 6" /></Lines>
    case 'map': return <Lines><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14" /></Lines>
    case 'microphone': return <Lines><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0m-6 6v4m-3 0h6" /></Lines>
    case 'mountain': return <Lines><path d="m3 20 6-11 4 6 3-5 5 10zM9 9l1.3 2 1.2-1.4" /></Lines>
    case 'music': return <Lines><path d="M9 18V7l8-2v11M9 11l8-2" /><circle cx="7" cy="18" r="2" /><circle cx="15" cy="16" r="2" /></Lines>
    case 'note': return <Lines><path d="M5 3h12v14l-5 4H5zM12 21v-4h5M8 8h6m-6 4h5" /></Lines>
    case 'pencil': return <Lines><path d="m5 19-1 2 2-1L19 7l-2-2zM16 4l2-2 2 2-2 2" /></Lines>
    case 'person-camera': return <Lines><circle cx="12" cy="5" r="2.5" /><path d="M9 21v-7l-2 3m5-3 3 3m-3-7v4m-4-4 4-2 4 2" /><rect x="14" y="10" width="5" height="4" rx=".5" /></Lines>
    case 'person-reading': return <Lines><circle cx="12" cy="5" r="2.5" /><path d="M8 21v-7l2-4 2 3 2-3 2 4v7M8 12l4 1 4-1" /><path d="M8 13a4 4 0 0 1 4 1 4 4 0 0 1 4-1v4a4 4 0 0 0-4 1 4 4 0 0 0-4-1z" /></Lines>
    case 'person-repairing': return <Lines><circle cx="9" cy="5" r="2.5" /><path d="M7 21v-7l2-4 3 3 3-2m-5-1 2 3m-4 8 2-4m7-8 3 3m-3-3 1-2" /><path d="m18 5 2 2-2 2-2-2z" /></Lines>
    case 'person-sitting': return <Lines><circle cx="12" cy="5" r="2.5" /><path d="M10 21v-7l2-4 3 3 3 1m-6-4-3 4m4 0-3 4h7M9 21h10" /></Lines>
    case 'person-walking': return <Lines><circle cx="12" cy="5" r="2.5" /><path d="m12 8-2 6 3 2 3 5m-4-7-4 4m5-4 4-3" /></Lines>
    case 'person-watering': return <Lines><circle cx="9" cy="5" r="2.5" /><path d="m8 21 1-7 2-4 3 3m-4 1 4 3 2 4m-5-11 4-2" /><path d="m15 13 5-1 1 3-5 1zM20 16l1 2m-3-1 1 2" /></Lines>
    case 'photo': return <Lines><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m5 16 5-5 3 3 2-2 4 4M7 9h.1" /></Lines>
    case 'planet': return <Lines><circle cx="12" cy="12" r="5" /><path d="M3 13c2-5 14-7 18-2-2 5-14 7-18 2Z" /></Lines>
    case 'plant': return <Lines><path d="M12 21v-8M12 16c-7 0-6-7-1-6 0-5 7-5 6 0 5-1 6 6-1 6M7 21h10" /></Lines>
    case 'portrait': return <Lines><path d="M5 10c0-5 3-8 7-8s7 3 7 8v3c0 4-3 7-7 7s-7-3-7-7z" /><path d="M6 9c1-5 4-7 7-7 4 0 6 3 6 7-2-2-4-3-6-3-2 0-5 1-7 3" /><circle cx="9" cy="11" r="2.5" /><circle cx="15" cy="11" r="2.5" /><path d="M11.5 11h1M9 16c2 1.5 4 1.5 6 0m-4.5 1 1.5 1 1.5-1M7 21c1-2 3-3 5-3s4 1 5 3" /></Lines>
    case 'puzzle': return <Lines><path d="M5 4h5a2 2 0 1 1 4 0h5v5a2 2 0 1 0 0 4v7h-6a2 2 0 1 0-4 0H5v-6a2 2 0 1 1 0-4z" /></Lines>
    case 'robot': return <Lines><rect x="5" y="7" width="14" height="12" rx="3" /><path d="M12 7V4m-2 0h4M5 12H3m18 0h-2M8 19v2m8-2v2" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><path d="M9 16h6" /></Lines>
    case 'rocket': return <Lines><path d="M14 4c4 3 5 7 4 11l-6 5-5-6c4-1 8 0 11 4-1 1-3 2-6 2" /><path d="m8 15-4 4m1-6-2-2" /><circle cx="14" cy="10" r="1.5" /></Lines>
    case 'satellite': return <Lines><path d="m10 10 4 4m-7-1 3-3 1-4 4-1 3 3-1 4-3 3-4-1zM6 6 3 3m15 15 3 3" /></Lines>
    case 'shell': return <Lines><path d="M4 18c0-8 7-13 13-10 5 3 3 11-3 12-5 1-7-4-4-7 3-3 7 1 4 4" /></Lines>
    case 'speech': return <Lines><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8" /></Lines>
    case 'star': return <Lines><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></Lines>
    case 'sun': return <Lines><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19" /></Lines>
    case 'telescope': return <Lines><path d="m7 7 9-3 2 5-9 3zM11 12l-2 8m5-10 3 8M7 21h11" /></Lines>
    case 'terminal': return <Lines><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m7 10 3 3-3 3m6 0h4" /></Lines>
    case 'train': return <Lines><rect x="5" y="4" width="14" height="15" rx="3" /><path d="M5 12h14M8 8h2m4 0h2M7 19l-2 2m12-2 2 2M3 21h18" /><circle cx="8" cy="15" r="1" /><circle cx="16" cy="15" r="1" /></Lines>
    case 'tree': return <Lines><path d="M12 21v-8M12 4c-7 5-4 11 0 9 4 2 7-4 0-9Z" /><path d="M7 21h10" /></Lines>
    case 'tripod': return <Lines><rect x="8" y="3" width="8" height="6" rx="1" /><circle cx="12" cy="6" r="1.5" /><path d="m12 9-4 12m4-12 4 12M5 21h14" /></Lines>
  }
}

export function Doodle({ type, size = 48, title, className }: DoodleProps) {
  const labelled = Boolean(title)

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={title}
    >
      <Drawing type={type} />
    </svg>
  )
}
