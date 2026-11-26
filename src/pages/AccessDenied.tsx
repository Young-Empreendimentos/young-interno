import { ShieldAlert, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthProvider'
import { Logo } from '../components/Logo'

export function AccessDenied() {
  const { user, signOut } = useAuth()

  return (
    <div className="auth">
      <div className="auth-inner">
        <span className="auth-logo">
          <Logo variant="y" />
        </span>
        <div className="auth-card">
          <div className="denied-icon">
            <ShieldAlert />
          </div>
          <h1>Acesso restrito</h1>
          <p className="lead">
            O portal é exclusivo para contas <b>@youngempreendimentos.com.br</b>.
          </p>
          {user?.email && (
            <p className="chip">
              Você entrou como <b>{user.email}</b>
            </p>
          )}
          <button className="ghost" onClick={() => void signOut()}>
            <LogOut />
            Sair e entrar com outra conta
          </button>
        </div>
      </div>
    </div>
  )
}
