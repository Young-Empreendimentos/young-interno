import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { APPS, CATEGORIES, type AppEntry } from '../config/apps'
import { Header } from '../components/Header'
import { SearchBar } from '../components/SearchBar'
import { AppCard } from '../components/AppCard'
import { Avisos } from '../components/Avisos'
import { Logo } from '../components/Logo'

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

export function Dashboard() {
  const [query, setQuery] = useState('')

  const filtered = useMemo<AppEntry[]>(() => {
    const q = normalize(query.trim())
    if (!q) return APPS
    return APPS.filter((app) =>
      normalize(`${app.name} ${app.description ?? ''} ${app.tech ?? ''}`).includes(q),
    )
  }, [query])

  const grouped = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        ...cat,
        apps: filtered.filter((a) => a.category === cat.id),
      })).filter((g) => g.apps.length > 0),
    [filtered],
  )

  return (
    <div>
      <Header />

      <main className="wrap gut">
        <section className="intro">
          <span className="eyebrow">Sistemas Young</span>
          <h1>
            Tudo da Young,
            <br />
            num só lugar<span className="dot">.</span>
          </h1>
          <p>Acesso centralizado aos sistemas internos. Escolha abaixo ou use a busca.</p>
          <SearchBar value={query} onChange={setQuery} />
        </section>

        <Avisos />

        {grouped.length === 0 ? (
          <div className="empty">
            <SearchX />
            <p>Nenhum sistema encontrado para “{query}”.</p>
          </div>
        ) : (
          grouped.map((group) => (
            <section className="section" key={group.id}>
              <div className="section-head">
                <span className="bar" />
                <h2>{group.label}</h2>
                <span className="count num">{group.apps.length}</span>
                <span className="rule" />
              </div>
              <div className="grid">
                {group.apps.map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      <footer className="site-footer">
        <div className="wrap gut">
          <p>Valorizando sonhos, construindo o futuro.</p>
          <span className="yy">
            <Logo variant="y" />
          </span>
        </div>
      </footer>
    </div>
  )
}
