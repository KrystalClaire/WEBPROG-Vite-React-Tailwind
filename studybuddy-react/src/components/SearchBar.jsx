// Controlled search input (used on Home and Messages).
export default function SearchBar({ id, value, onChange, placeholder, inputRef, className = '' }) {
  return (
    <div
      role="search"
      className={`flex min-h-[46px] items-center gap-2.5 rounded-full border border-accent bg-card px-[15px] text-ink focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-lavender/30 ${className}`}
    >
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="m16.5 16.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <input
        id={id}
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent text-[0.86rem] text-ink outline-0 placeholder:text-muted"
      />
    </div>
  )
}
