import './SearchBar.css'

export function SearchBar({ value, onChange, placeholder = 'Search by title or author' }) {
  return (
    <div className="search-bar">
      <label htmlFor="catalog-search" className="visually-hidden">
        {placeholder}
      </label>
      <input
        id="catalog-search"
        type="search"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
