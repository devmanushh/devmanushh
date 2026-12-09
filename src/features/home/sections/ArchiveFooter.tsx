import { site } from '@/data/site'

export function ArchiveFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__rule" aria-hidden="true" />
        <div className="site-footer__copy">
          <p className="site-footer__name">
            <span>{site.name}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 8.5c0 5-8 11-8 11s-8-6-8-11a4 4 0 0 1 7-2.5l1 1.3 1-1.3a4 4 0 0 1 7 2.5Z" />
            </svg>
          </p>
          <p>{site.footer}</p>
        </div>
      </div>
    </footer>
  )
}
