import { Search, X } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="searchwrap">
      <Search />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar sistema…"
        aria-label="Buscar sistema"
      />
      {value && (
        <button className="clear" onClick={() => onChange('')} title="Limpar">
          <X />
        </button>
      )}
    </div>
  )
}
