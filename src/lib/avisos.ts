import { supabase } from './supabase'

export type Prioridade = 'info' | 'importante' | 'urgente'

export interface Aviso {
  id: string
  titulo: string | null
  mensagem: string
  prioridade: Prioridade
  ativo: boolean
  inicio: string
  fim: string | null
  criado_por: string | null
  created_at: string
}

/** Avisos ativos e dentro da janela de validade (filtro de data no cliente — tabela pequena). */
export async function fetchAvisos(): Promise<Aviso[]> {
  const { data, error } = await supabase
    .from('portal_avisos')
    .select('*')
    .eq('ativo', true)
    .order('created_at', { ascending: false })
  if (error) {
    console.warn('[avisos]', error.message)
    return []
  }
  const now = Date.now()
  return (data ?? []).filter((a: Aviso) => {
    const inicioOk = !a.inicio || new Date(a.inicio).getTime() <= now
    const fimOk = !a.fim || new Date(a.fim).getTime() > now
    return inicioOk && fimOk
  }) as Aviso[]
}

/** O usuário logado é admin do mural? (RPC SECURITY DEFINER, só authenticated) */
export async function souAdmin(): Promise<boolean> {
  const { data, error } = await supabase.rpc('portal_sou_admin')
  if (error) return false
  return Boolean(data)
}

export async function criarAviso(input: {
  titulo?: string
  mensagem: string
  prioridade: Prioridade
  fim?: string | null
  criado_por?: string | null
}) {
  return supabase.from('portal_avisos').insert({
    titulo: input.titulo?.trim() || null,
    mensagem: input.mensagem.trim(),
    prioridade: input.prioridade,
    fim: input.fim || null,
    criado_por: input.criado_por || null,
  })
}

/** "Apagar" = desativar (mantém histórico). */
export async function desativarAviso(id: string) {
  return supabase.from('portal_avisos').update({ ativo: false }).eq('id', id)
}
