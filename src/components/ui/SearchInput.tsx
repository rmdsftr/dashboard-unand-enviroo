import { SearchIcon } from './icons'
import './SearchInput.css'

type Props = {
  nilai: string
  onChange: (v: string) => void
  label: string
  placeholder: string
}

export function SearchInput({ nilai, onChange, label, placeholder }: Props) {
  return (
    <label className="ds-search">
      <SearchIcon size={18} className="ds-search__ikon" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        className="ds-search__input"
        value={nilai}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
