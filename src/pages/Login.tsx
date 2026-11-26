import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthProvider'
import { isSupabaseConfigured } from '../lib/supabase'
import { Logo } from '../components/Logo'

export function Login() {
  const { signInWithGoogle } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleGoogle() {
    setError(null)
    setLoading(true)
    const { error } = await signInWithGoogle()
    if (error) {
      setError(traduzErro(error))
      setLoading(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth-inner">
        <span className="auth-logo">
          <Logo variant="y" />
        </span>
        <h1>Portal Interno</h1>
        <p className="lead">
          Acesse todos os sistemas da Young com sua conta{' '}
          <b>@youngempreendimentos.com.br</b>.
        </p>

        <div className="auth-card">
          <button className="gbtn" onClick={handleGoogle} disabled={loading}>
            {loading ? (
              <Loader2 className="go" style={{ opacity: 1, width: 18, height: 18 }} />
            ) : (
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
            )}
            {loading ? 'Redirecionando…' : 'Entrar com Google'}
          </button>

          {error && <p className="note err">{error}</p>}
          {!isSupabaseConfigured && (
            <p className="note info">Supabase não configurado. Verifique as variáveis de ambiente.</p>
          )}
        </div>

        <p className="slogan">Valorizando sonhos, construindo o futuro.</p>
      </div>
    </div>
  )
}

function traduzErro(msg: string): string {
  if (/popup|cancel/i.test(msg)) return 'Login cancelado. Tente novamente.'
  if (/rate limit/i.test(msg)) return 'Muitas tentativas. Aguarde um instante.'
  if (/redirect/i.test(msg)) return 'URL de redirecionamento não autorizada no Supabase.'
  return msg
}
