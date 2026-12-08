import StatusBadge from './StatusBadge'

// One person on the Home page. `onAdd` is only passed for people who aren't friends yet.
export default function PersonCard({ person, onOpen, onAdd }) {
  const { id, name, section, status, photo, available } = person
  return (
    <article className="flex min-h-[150px] gap-5 rounded-[20px] bg-primary p-[22px] text-white">
      <img
        src={photo}
        alt=""
        className="size-[92px] shrink-0 rounded-full border border-white/40 object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[1.35rem] font-medium leading-tight">
            <button type="button" onClick={() => onOpen(id)} className="text-left hover:underline">
              {name}
            </button>
          </h3>
          <StatusBadge status={status} />
        </div>
        <p className="mt-1 font-display text-[0.68rem] leading-normal">
          {section}
          <br />
          Available: {available}
        </p>
        {onAdd && (
          <button
            type="button"
            onClick={() => onAdd(id)}
            className="mt-auto self-start rounded-full border border-white/70 px-3.5 py-1 text-xs font-semibold transition-colors hover:bg-white hover:text-primary"
          >
            + Add friend
          </button>
        )}
      </div>
    </article>
  )
}
