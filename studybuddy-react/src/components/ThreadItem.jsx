export default function ThreadItem({ thread, active, onSelect }) {
  const { id, name, photo, time, unread, messages } = thread
  const last = messages[messages.length - 1]
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-current={active ? 'true' : undefined}
      className={`relative flex min-h-[74px] w-full items-center gap-3 rounded-[17px] border px-3 py-2.5 text-left text-ink ${
        active ? 'border-primary bg-tint' : 'border-accent/60 bg-card'
      }`}
    >
      <img
        src={photo}
        alt=""
        className="size-12 shrink-0 rounded-full border-2 border-white object-cover ring-1 ring-primary/35"
      />
      <span className="block min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <strong className="truncate font-display text-[0.93rem] font-semibold leading-tight">{name}</strong>
          <time className="shrink-0 text-[0.68rem] text-muted">{time}</time>
        </span>
        <span className="mt-1 block truncate text-xs leading-snug text-muted">
          {last ? last.text : 'Say hi 👋'}
        </span>
      </span>
      {unread && (
        <span aria-label="Unread message" className="absolute bottom-2.5 right-[11px] size-[7px] rounded-full bg-accent" />
      )}
    </button>
  )
}
