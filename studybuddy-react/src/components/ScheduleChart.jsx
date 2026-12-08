import { days, dates, times } from '../data/schedule'

export default function ScheduleChart({ id, blocks }) {
  const row =
    'grid grid-cols-[var(--gutter)_repeat(7,minmax(0,1fr))] text-center font-display text-[0.65rem] leading-snug sm:text-xs'

  return (
    <section
      aria-labelledby={id}
      className="min-w-0 rounded-[22px] bg-primary px-3.5 pb-6 pt-5 text-white [--gutter:42px] sm:px-6 sm:[--gutter:52px]"
    >
      <h2 id={id} className="mb-[18px] text-center font-display text-[1.35rem] font-medium leading-none">
        Schedule / Availability
      </h2>

      <div className={row}>
        <span />
        {days.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className={row}>
        <span />
        {dates.map((date) => (
          <span key={date}>{date}</span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-[var(--gutter)_minmax(0,1fr)]">
        <div className="grid grid-rows-6 items-center font-display text-xs leading-none">
          {times.map((time) => (
            <span key={time}>{time}</span>
          ))}
        </div>
        <div className="relative isolate grid aspect-[7/4.2] w-full min-w-0 grid-cols-7 grid-rows-6 border border-lavender">
          {blocks.map((block) => (
            <i
              key={block.id}
              className="block w-full bg-lavender"
              style={{ gridColumn: block.col, gridRow: `${block.row} / span ${block.span}` }}
            />
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.55) 1px, transparent 1px)',
              backgroundSize: 'calc(100% / 7) calc(100% / 6)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
