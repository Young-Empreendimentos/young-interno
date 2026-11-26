import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Info, Loader2, Megaphone, Plus, Trash2, X } from 'lucide-react'
import { useAuth } from '../context/AuthProvider'
import { supabase } from '../lib/supabase'
import {
  criarAviso,
  desativarAviso,
  fetchAvisos,
  souAdmin,
  type Aviso,
  type Prioridade,
} from '../lib/avisos'

const PRIO: Record<Prioridade, { label: string; Icon: typeof Info }> = {
  info: { label: 'Informativo', Icon: Info },
  importante: { label: 'Importante', Icon: Megaphone },
  urgente: { label: 'Urgente', Icon: AlertTriangle },
}

const DISMISS_KEY = 'avisos_dispensados'
function lerDispensados(): string[] {
  try {
    return JSON.parse(localStorage.getItem(DISMISS_KEY) ?? '[]')
  } catch {
    return []
  }
}

function quando(iso: string) {
  const d = new Date(iso)
  const dias = Math.floor((Date.now() - d.getTime()) / 86400000)
  if (dias <= 0) return 'hoje'
  if (dias === 1) return 'ontem'
  if (dias < 7) return `há ${dias} dias`
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export function Avisos() {
  const { user } = useAuth()
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const [admin, setAdmin] = useState(false)
  const [dispensados, setDispensados] = useState<string[]>(lerDispensados)
  const [form, setForm] = useState(false)

  const load = useRef(async () => {
    setAvisos(await fetchAvisos())
  })

  useEffect(() => {
    load.current()
    souAdmin().then(setAdmin)
    const ch = supabase
      .channel('portal-avisos')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'portal_avisos' }, () =>
        load.current(),
      )
      .subscribe()
    return () => {
      supabase.removeChannel(ch)
    }
  }, [])

  function dispensar(id: string) {
    const novo = [...dispensados, id]
    setDispensados(novo)
    try {
      localStorage.setItem(DISMISS_KEY, JSON.stringify(novo.slice(-200)))
    } catch {
      /* ignora */
    }
  }

  async function desativar(id: string) {
    await desativarAviso(id)
    load.current()
  }

  const visiveis = avisos.filter((a) => !dispensados.includes(a.id))

  // Sem avisos e não é admin → o mural some.
  if (visiveis.length === 0 && !admin) return null

  return (
    <section className="mural">
      <div className="mural-head">
        <span className="eyebrow">Avisos</span>
        {admin && (
          <button className="novo-aviso" onClick={() => setForm((f) => !f)}>
            {form ? <X /> : <Plus />}
            {form ? 'Fechar' : 'Novo aviso'}
          </button>
        )}
      </div>

      {admin && form && (
        <AvisoForm
          email={user?.email ?? null}
          onDone={() => {
            setForm(false)
            load.current()
          }}
        />
      )}

      {visiveis.map((a) => {
        const { Icon, label } = PRIO[a.prioridade]
        return (
          <article className={`aviso ${a.prioridade}`} key={a.id}>
            <span className="aviso-ico">
              <Icon />
            </span>
            <div className="aviso-body">
              <div className="aviso-top">
                {a.titulo && <strong>{a.titulo}</strong>}
                <span className="aviso-tag">{label}</span>
                <span className="aviso-data">· {quando(a.created_at)}</span>
              </div>
              <p>{a.mensagem}</p>
            </div>
            <div className="aviso-acoes">
              {admin && (
                <button className="aviso-x" title="Desativar (remove do mural)" onClick={() => desativar(a.id)}>
                  <Trash2 />
                </button>
              )}
              <button className="aviso-x" title="Dispensar" onClick={() => dispensar(a.id)}>
                <X />
              </button>
            </div>
          </article>
        )
      })}

      {visiveis.length === 0 && admin && (
        <p className="mural-vazio">Nenhum aviso ativo. Clique em “Novo aviso” para publicar.</p>
      )}
    </section>
  )
}

function AvisoForm({ email, onDone }: { email: string | null; onDone: () => void }) {
  const [titulo, setTitulo] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [prioridade, setPrioridade] = useState<Prioridade>('info')
  const [fim, setFim] = useState('')
  const [saving, setSaving] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  async function publicar() {
    if (!mensagem.trim()) return
    setSaving(true)
    setErro(null)
    const { error } = await criarAviso({
      titulo,
      mensagem,
      prioridade,
      fim: fim ? new Date(fim + 'T23:59:59').toISOString() : null,
      criado_por: email,
    })
    setSaving(false)
    if (error) {
      setErro(error.message)
      return
    }
    onDone()
  }

  return (
    <div className="aviso-form">
      <input
        className="af-in"
        placeholder="Título (opcional)"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <textarea
        className="af-in"
        placeholder="Mensagem do aviso…"
        rows={3}
        value={mensagem}
        onChange={(e) => setMensagem(e.target.value)}
      />
      <div className="af-row">
        <label className="af-field">
          <span>Prioridade</span>
          <select value={prioridade} onChange={(e) => setPrioridade(e.target.value as Prioridade)}>
            <option value="info">Informativo</option>
            <option value="importante">Importante</option>
            <option value="urgente">Urgente</option>
          </select>
        </label>
        <label className="af-field">
          <span>Expira em (opcional)</span>
          <input type="date" value={fim} onChange={(e) => setFim(e.target.value)} />
        </label>
        <button className="af-pub" onClick={publicar} disabled={saving || !mensagem.trim()}>
          {saving ? <Loader2 className="spin-inline" /> : null}
          Publicar
        </button>
      </div>
      {erro && <p className="af-erro">{erro}</p>}
    </div>
  )
}
