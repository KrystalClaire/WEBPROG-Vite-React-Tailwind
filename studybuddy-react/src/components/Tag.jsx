export default function Tag({ children, onRemove }) {
  return (
    <span className="inline-flex min-w-[62px] items-center justify-center gap-1.5 rounded-[3px] bg-primary px-[9px] py-[3px] font-display text-[0.65rem] font-medium leading-none text-white">
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${children}`}
          className="text-sm leading-none text-white/80 hover:text-white"
        >
          ×
        </button>
      )}
    </span>
  )
}
