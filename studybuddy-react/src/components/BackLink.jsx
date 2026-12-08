export default function BackLink({ onClick, label = 'Back', className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex size-11 items-center justify-center rounded-full ${className}`}
    >
      <img src="/images/ui/back.png" alt="" className="h-8 w-[30px] object-contain dark:invert" />
    </button>
  )
}
