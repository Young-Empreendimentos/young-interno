import { useEffect, useState } from 'react'
import { LogOut, Moon, Sun } from 'lucide-react'
import { useAuth } from '../context/AuthProvider'
import { Logo } from './Logo'

/** Tema: padrão SEMPRE claro; escuro só quando a pessoa escolhe (persiste). */
function useTheme() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'dark'
    } catch {
      return false
    }
  })
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.dataset.theme = 'dark'
    else root.removeAttribute('data-theme')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      /* ignora */
    }
  }, [dark])
  return { dark, toggle: () => setDark((d) => !d) }
}

export function Header() {
  const { user, signOut } = useAuth()
  const { dark, toggle } = useTheme()

  const nome =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email?.split('@')[0] ??
    'usuário'

  const iniciais = nome
    .split(/[.\s]+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('')

  return (
    <header className="masthead">
      <div className="wrap gut">
        <div className="brand">
          <span className="logo">
            <Logo variant="wordmark" />
          </span>
          <span className="tag">Portal Interno</span>
        </div>

        <div className="mast-r">
          <div className="who">
            <div className="nm">{nome}</div>
            <div className="em">{user?.email}</div>
          </div>
          <div className="av">{iniciais}</div>
          <button
            className="ic"
            title={dark ? 'Tema claro' : 'Tema escuro'}
            aria-label="Alternar tema"
            onClick={toggle}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button className="ic" title="Sair" onClick={() => void signOut()}>
            <LogOut />
          </button>
        </div>
      </div>
    </header>
  )
}
