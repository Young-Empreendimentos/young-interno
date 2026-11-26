import { useAuth } from './context/AuthProvider'
import { isAllowedEmail } from './config/access'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { AccessDenied } from './pages/AccessDenied'

export default function App() {
  const { session, user, loading } = useAuth()

  if (loading) {
    return (
      <div className="app-loader">
        <span className="spin" />
      </div>
    )
  }

  // Sem sessão → login
  if (!session) return <Login />

  // Logado, mas fora do domínio permitido → acesso restrito (validação no código)
  if (!isAllowedEmail(user?.email)) return <AccessDenied />

  return <Dashboard />
}
