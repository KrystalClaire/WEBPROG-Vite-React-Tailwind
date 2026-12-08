// Controlled accordion panel: the parent decides which one is `open` (lifting state up).
export default function AccordionItem({ id, icon, title, subtitle, open, onToggle, children }) {
  return (
    <div className="mb-3.5 overflow-hidden rounded-[20px] border border-line bg-card">
      <h2>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => onToggle(id)}
          className={`flex min-h-[78px] w-full items-center gap-4 px-5 text-left text-ink ${open ? 'bg-lavender/10' : 'bg-card'}`}
        >
          <img src={`/images/ui/${icon}`} alt="" className="size-[30px] object-contain" />
          <span className="flex-1">
            <strong className="block font-display text-[1.05rem]">{title}</strong>
            <small className="text-[0.73rem]">{subtitle}</small>
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={`transition-transform ${open ? 'rotate-180' : ''}`}
          >
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h2>
      {open && (
        <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} className="p-2">
          {children}
        </div>
      )}
    </div>
  )
}
