import { ArrowUpRight } from 'lucide-react'
import type { AppEntry } from '../config/apps'

const STATUS_LABEL: Record<AppEntry['status'], string | null> = {
  ativo: null,
  legado: 'Legado',
  'em-breve': 'Em breve',
}

export function AppCard({ app }: { app: AppEntry }) {
  const Icon = app.icon
  const disabled = app.url === '#' || app.status === 'em-breve'
  const statusLabel = STATUS_LABEL[app.status]

  return (
    <a
      href={disabled ? undefined : app.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-disabled={disabled}
      onClick={(e) => disabled && e.preventDefault()}
      className={disabled ? 'card off' : 'card'}
    >
      <div className="card-top">
        <span className="tile">
          <Icon strokeWidth={2} />
        </span>
        <div className="card-top-r">
          {app.badge && <span className="pill">{app.badge}</span>}
          {statusLabel && <span className="pill" style={{ background: 'var(--muted)' }}>{statusLabel}</span>}
          {!disabled && <ArrowUpRight className="go" />}
        </div>
      </div>

      <div>
        <h3>{app.name}</h3>
        {app.description && <p>{app.description}</p>}
      </div>
    </a>
  )
}
