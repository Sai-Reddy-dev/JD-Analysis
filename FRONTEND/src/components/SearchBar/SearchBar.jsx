// SearchBar.jsx
// -------------------------------------------------------------
// Search input that filters dashboard content. The actual filtering
// lives in the parent (Results); this component just reports the
// query via `value` / `onChange` so it stays presentational.
//
// `inputRef` is forwarded so keyboard shortcuts (Ctrl+F) can focus
// the search field from outside the component.
// -------------------------------------------------------------

import { forwardRef } from 'react'
import './SearchBar.css'

function SearchBar({ value, onChange }, ref) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        ref={ref}
        type="search"
        className="search-bar__input"
        placeholder="Search skills, keywords, responsibilities..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search analysis results"
      />
    </div>
  )
}

export default forwardRef(SearchBar)
