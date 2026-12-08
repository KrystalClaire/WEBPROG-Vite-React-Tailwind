import BackLink from '../components/BackLink'
import Container from '../components/Container'
import ScheduleChart from '../components/ScheduleChart'
import StatusBadge from '../components/StatusBadge'
import TagSection from '../components/TagSection'
import { defaultSchedule } from '../data/schedule'

export default function FriendProfile({ person, isFriend, onToggleFriend, onMessage, onBack }) {
  if (!person) {
    return (
      <main className="bg-page py-16">
        <Container>
          <BackLink onClick={onBack} />
          <p className="mt-4">We couldn’t find that profile.</p>
        </Container>
      </main>
    )
  }

  const isActive = person.status === 'active'

  return (
    <main className="min-h-[calc(100vh_-_120px)] bg-page pb-16 pt-7 sm:min-h-[calc(100vh_-_82px)] sm:pt-[42px]">
      <Container>
        <BackLink onClick={onBack} label="Back to friends" className="mb-3" />
        <div className="grid items-start gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-[22px] bg-primary p-6 text-white sm:p-[34px]">
              <div className="flex items-center gap-4 sm:gap-6">
                <img src={person.photo} alt={person.name} className="size-28 shrink-0 rounded-[30px] border border-white object-cover sm:size-[142px]" />
                <div className="min-w-0">
                  <h1 className="mb-1 font-display text-[1.6rem] leading-tight">{person.name}</h1>
                  <div className="mb-2 text-sm">{person.year} &nbsp;•&nbsp; {person.section}</div>
                  <StatusBadge status={person.status} />
                  <p className="mb-0 mt-2 font-script text-[1.2rem] font-medium leading-none">{person.note}</p>
                </div>
              </div>
            </section>

            <section className="rounded-[20px] border border-line bg-card px-6 py-[22px]">
              <h2 className="mb-[18px] flex items-center gap-3 font-display text-[1.22rem] font-semibold leading-none">
                <span aria-hidden="true" className={isActive ? 'text-active' : 'text-offline'}>●</span>
                {isActive ? 'Available now' : 'Not available right now'}
              </h2>
              <small>{isActive ? 'Open for study sessions!' : 'Check the schedule for open times.'}</small>
              <p className="mb-0 mt-2 text-sm text-muted">Usually free: {person.available}</p>
            </section>

            <TagSection icon="icon-subjects.png" title="Subjects" tags={person.subjects} />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onMessage(person)}
                className="min-h-[46px] flex-1 rounded-full bg-primary font-semibold text-white transition-colors hover:bg-[#30265f]"
              >
                Message
              </button>
              <button
                type="button"
                onClick={() => onToggleFriend(person.id)}
                aria-pressed={isFriend}
                aria-label={isFriend ? `Remove ${person.name} from friends` : `Add ${person.name} as a friend`}
                className={`min-h-[46px] rounded-full px-6 font-semibold transition-colors ${
                  isFriend
                    ? 'bg-transparent text-primary ring-1 ring-primary hover:bg-primary hover:text-white dark:text-lavender dark:ring-lavender'
                    : 'bg-primary text-white hover:bg-[#30265f]'
                }`}
              >
                {isFriend ? '✓ Friends' : '+ Add'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ScheduleChart id="friend-schedule-title" blocks={defaultSchedule} />
          </div>
        </div>
      </Container>
    </main>
  )
}
