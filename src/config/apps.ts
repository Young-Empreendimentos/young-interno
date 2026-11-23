import {
  BarChart3,
  Calculator,
  Coins,
  CreditCard,
  Database,
  DraftingCompass,
  FileStack,
  Grid2x2,
  Handshake,
  HardHat,
  Headset,
  LandPlot,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  MapPinned,
  Megaphone,
  MessagesSquare,
  PencilRuler,
  Percent,
  ScrollText,
  SlidersHorizontal,
  Stamp,
  Target,
  TrendingUp,
  Truck,
  UsersRound,
  UserSearch,
  type LucideIcon,
} from 'lucide-react'

export type AppStatus = 'ativo' | 'em-breve' | 'legado'

export interface AppCategory {
  id: string
  label: string
  /** Cor de acento do grupo (token do design system). */
  accent: string
}

export interface AppEntry {
  id: string
  name: string
  /** Descrição curta exibida no card. Opcional. */
  description?: string
  /** URL de acesso ao sistema. */
  url: string
  icon: LucideIcon
  category: AppCategory['id']
  status: AppStatus
  /** Selo curto no canto do card (ex.: 'Externos'). */
  badge?: string
  /** Tecnologia/hospedagem — informativo. */
  tech?: string
  /**
   * Reservado para filtro por permissão (fase 2).
   * Ex.: ['admin', 'comercial']. Vazio/undefined = visível a todos.
   */
  roles?: string[]
}

/* ------------------------------------------------------------------ */
/*  Categorias                                                         */
/* ------------------------------------------------------------------ */
export const CATEGORIES: AppCategory[] = [
  { id: 'novos-negocios', label: 'Novos Negócios', accent: 'var(--color-young-orange-dark)' },
  { id: 'comercial', label: 'Comercial & Vendas', accent: 'var(--color-young-orange)' },
  { id: 'financeiro', label: 'Financeiro & Cobrança', accent: 'var(--color-young-teal)' },
  { id: 'obras', label: 'Obras & Engenharia', accent: 'var(--color-young-blue-bright)' },
  { id: 'pessoas', label: 'Pessoas & Frota', accent: 'var(--color-young-gray-light)' },
  { id: 'gestao', label: 'Gestão', accent: 'var(--color-young-blue-bright)' },
]

/* ------------------------------------------------------------------ */
/*  Aplicações                                                         */
/* ------------------------------------------------------------------ */
export const APPS: AppEntry[] = [
  // --- Novos Negócios ---
  {
    id: 'perdigueiro',
    name: 'Perdigueiro',
    description: 'Captação de novas áreas e glebas + pesquisa de mercado.',
    url: 'https://perdigueiro.youngempreendimentos.com.br/login',
    icon: LandPlot,
    category: 'novos-negocios',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'demografia-municipal',
    name: 'Demografia Municipal',
    description: 'Dados demográficos dos municípios para análise de novos negócios.',
    url: 'https://demografiamunicipal.youngempreendimentos.com.br/',
    icon: BarChart3,
    category: 'novos-negocios',
    status: 'ativo',
    tech: 'Lovable',
  },

  // --- Comercial & Vendas ---
  {
    id: 'crm',
    name: 'CRM & Comercial',
    description: 'Funil de vendas, leads, tabela de preços, lotes e contratos.',
    url: 'https://pingolead.youngempreendimentos.com.br/dashboard',
    icon: Handshake,
    category: 'comercial',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'comissoes',
    name: 'Comissões',
    description: 'Cálculo e aprovação de comissões de corretores.',
    url: 'https://comissoes.youngempreendimentos.com.br/login',
    icon: Percent,
    category: 'comercial',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'lotfinder',
    name: 'Lotfinder',
    description: 'Mapa dos empreendimentos: cada lote por status e preço.',
    url: 'https://lotfinder.youngempreendimentos.com.br/',
    icon: MapPinned,
    category: 'comercial',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'simulador',
    name: 'Simulador de Vendas',
    description: 'Monta a proposta (entrada, parcela, prazo, reforços) e gera o contrato.',
    url: 'https://simulador.youngempreendimentos.com.br/',
    icon: SlidersHorizontal,
    category: 'comercial',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'simulacao-corretores',
    name: 'Simulação Corretores',
    description: 'Simulador de propostas para corretores externos.',
    url: 'https://simulacaocorretores.youngempreendimentos.com.br/',
    icon: Coins,
    category: 'comercial',
    status: 'ativo',
    badge: 'Externos',
    tech: 'Lovable',
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description: 'Indicadores, cronogramas e status ao vivo das campanhas.',
    url: 'https://vargas.youngempreendimentos.com.br',
    icon: Megaphone,
    category: 'comercial',
    status: 'ativo',
  },

  // --- Financeiro & Cobrança ---
  {
    id: 'adimpla',
    name: 'ADIMPLA',
    description: 'Gestão de cobrança e inadimplência.',
    url: 'https://adimpla.youngempreendimentos.com.br/login',
    icon: CreditCard,
    category: 'financeiro',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'posvenda',
    name: 'Pós-venda',
    description: 'Distratos, renegociação, leilão, titularidade e escritura.',
    url: 'https://processosposvenda.youngempreendimentos.com.br/',
    icon: Headset,
    category: 'financeiro',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'sienge',
    name: 'Sienge',
    description: 'ERP: contratos, unidades, clientes e parcelas.',
    url: 'https://youngemp.sienge.com.br/sienge/8/index.html',
    icon: Database,
    category: 'financeiro',
    status: 'ativo',
    tech: 'ERP',
  },
  {
    id: 'registros',
    name: 'Registros',
    description: 'Registros de cartório, documentação e comprovantes.',
    url: 'https://sistemaderegistros.youngempreendimentos.com.br/login',
    icon: FileStack,
    category: 'financeiro',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'recalcula',
    name: 'Recalcula',
    description: 'Recálculo e aditivos de contratos.',
    url: 'https://recalcula.youngempreendimentos.com.br/',
    icon: Calculator,
    category: 'financeiro',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'titulos',
    name: 'Títulos',
    description: 'Gestão de títulos.',
    url: 'https://titulos.youngempreendimentos.com.br/',
    icon: ScrollText,
    category: 'financeiro',
    status: 'ativo',
  },

  // --- Obras & Engenharia ---
  {
    id: 'paver',
    name: 'Paver',
    description: 'Gestão de obras: EAP, diários, orçamentos e fotos.',
    url: 'https://paver.youngempreendimentos.com.br/',
    icon: HardHat,
    category: 'obras',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'esquadro',
    name: 'Esquadro',
    description: 'Demandas de projetos e registro de horas.',
    url: 'https://esquadro.youngempreendimentos.com.br/',
    icon: PencilRuler,
    category: 'obras',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'destrava',
    name: 'Destrava',
    description: 'Licenciamento de empreendimentos junto a órgãos externos (Kanban).',
    url: 'https://destrava.youngempreendimentos.com.br/',
    icon: Stamp,
    category: 'obras',
    status: 'ativo',
    tech: 'React · Railway',
  },
  {
    id: 'prancheta',
    name: 'Prancheta',
    description: 'Projetos e desenhos técnicos.',
    url: 'https://young-empreendimentos.github.io/prancheta/',
    icon: DraftingCompass,
    category: 'obras',
    status: 'ativo',
    tech: 'GitHub Pages',
  },
  {
    id: 'projetos',
    name: 'Projetos de Loteamento',
    description: 'Gera o projeto do loteamento a partir do DXF da gleba.',
    url: 'https://projetos.youngempreendimentos.com.br/',
    icon: Grid2x2,
    category: 'obras',
    status: 'ativo',
    tech: 'Railway',
  },

  // --- Pessoas & Frota ---
  {
    id: 'rh',
    name: 'RH · Pilares',
    description: 'Funcionários, folha, aditivos, treinamentos e auditorias.',
    url: 'https://pilares.youngempreendimentos.com.br/',
    icon: UsersRound,
    category: 'pessoas',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'talents',
    name: 'Talents',
    description: 'Recrutamento e seleção.',
    url: 'https://talents.youngempreendimentos.com.br/',
    icon: UserSearch,
    category: 'pessoas',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'frota',
    name: 'Frota',
    description: 'Veículos, manutenções, abastecimentos e sinistros.',
    url: 'https://frota.youngempreendimentos.com.br/',
    icon: Truck,
    category: 'pessoas',
    status: 'ativo',
    tech: 'React · Railway',
  },
  {
    id: 'metas',
    name: 'Metas',
    description: 'Metas e objetivos da equipe.',
    url: 'https://metas.youngempreendimentos.com.br/',
    icon: Target,
    category: 'pessoas',
    status: 'ativo',
  },

  // --- Gestão ---
  {
    id: 'contabil',
    name: 'Contábil Gerencial',
    url: 'https://isidra.youngempreendimentos.com.br/',
    icon: Landmark,
    category: 'gestao',
    status: 'ativo',
    tech: 'React · Railway',
  },
  {
    id: 'posicao',
    name: 'Posição',
    url: 'https://posicao.youngempreendimentos.com.br/#',
    icon: LayoutDashboard,
    category: 'gestao',
    status: 'ativo',
    tech: 'Lovable',
  },
  {
    id: 'conversas',
    name: 'Conversas',
    description: 'Central de atendimento e conversas com clientes.',
    url: 'https://chatwoot-production-1787.up.railway.app',
    icon: MessagesSquare,
    category: 'gestao',
    status: 'ativo',
    tech: 'Railway',
  },
  {
    // Para todos: quem não é da TI só vê "Fazer um pedido" e "Meus pedidos";
    // a própria Central mostra o quadro (andamento e feitos) só para a equipe da TI.
    id: 'central-ti',
    name: 'Central da TI',
    description: 'Peça ajuda à TI (problema, melhoria, acesso, sistema novo) e acompanhe seus pedidos.',
    url: 'https://ti.youngempreendimentos.com.br/',
    icon: LifeBuoy,
    category: 'gestao',
    status: 'ativo',
    tech: 'React · Railway',
  },
  {
    id: 'viabilidade',
    name: 'Viabilidade',
    description: 'Viabilidade financeira dos empreendimentos por fase: premissas, indicadores e critérios de investimento.',
    url: 'https://viabilidade.youngempreendimentos.com.br/',
    icon: TrendingUp,
    category: 'gestao',
    status: 'ativo',
    tech: 'React · Railway',
  },
]
