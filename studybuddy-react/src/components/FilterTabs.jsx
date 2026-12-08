export default function FilterTabs({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={`min-h-[42px] rounded-full border border-primary px-5 text-sm font-semibold transition-colors ${
              selected ? 'bg-primary text-white' : 'bg-card text-ink hover:bg-primary hover:text-white'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
