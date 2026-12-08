import { useState } from 'react'
import BackLink from '../components/BackLink'
import Container from '../components/Container'
import ScheduleChart from '../components/ScheduleChart'
import TagSection from '../components/TagSection'
import TextField from '../components/TextField'
import { defaultSchedule } from '../data/schedule'

export default function Profile({ user, onUpdateUser, onBack }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(user)
  const [copied, setCopied] = useState(false)

  const view = editing ? draft : user

  const startEditing = () => {
    setDraft(user)
    setEditing(true)
  }
  const save = () => {
    onUpdateUser({ ...draft, name: draft.name.trim() || user.name, section: draft.section.trim() || user.section })
    setEditing(false)
  }
  const cancel = () => setEditing(false)

  const addTag = (field) => (value) => setDraft((d) => ({ ...d, [field]: [...d[field], value] }))
  const removeTag = (field) => (value) => setDraft((d) => ({ ...d, [field]: d[field].filter((t) => t !== value) }))

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${user.name} (${user.section}) is on Study Buddy`)
    } catch {
      // Clipboard can be blocked (e.g. non-secure context) – still show feedback
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const buttonClass = 'min-h-[46px] rounded-full bg-primary px-6 font-semibold text-white transition-colors hover:bg-[#30265f]'

  return (
    <main className="min-h-[calc(100vh_-_120px)] bg-page pb-16 pt-7 sm:min-h-[calc(100vh_-_82px)] sm:pt-[42px]">
      <Container>
        <div className="mb-6 flex items-center gap-3">
          <BackLink onClick={onBack} />
          <h1 className="font-display text-[clamp(2.1rem,3vw,2.8rem)] font-semibold tracking-tight">Profile</h1>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <section className="flex flex-col items-start gap-[22px] rounded-[20px] border border-line bg-card p-6 sm:flex-row sm:items-center">
              <img src={view.photo} alt={view.name} className="size-28 shrink-0 rounded-[30px] border border-primary/35 object-cover sm:size-[142px]" />
              <div className="w-full min-w-0 flex-1">
                {editing ? (
                  <div className="space-y-3">
                    <TextField id="profile-name" label="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                    <TextField id="profile-section" label="Section" value={draft.section} onChange={(e) => setDraft({ ...draft, section: e.target.value })} />
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-[1.55rem] font-semibold leading-[1.1]">{user.name}</h2>
                    <small>{user.section}</small>
                  </>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  {editing ? (
                    <>
                      <button type="button" onClick={save} className={buttonClass}>Save changes</button>
                      <button type="button" onClick={cancel} className={`${buttonClass} !bg-transparent !text-primary ring-1 ring-primary dark:!text-lavender dark:ring-lavender`}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={startEditing} className={buttonClass}>Edit profile</button>
                      <button type="button" onClick={share} className={buttonClass}>{copied ? 'Copied!' : 'Share profile'}</button>
                    </>
                  )}
                </div>
              </div>
            </section>

            <TagSection
              icon="icon-about.png"
              title="About me"
              tags={view.interests}
              editing={editing}
              onAdd={addTag('interests')}
              onRemove={removeTag('interests')}
              placeholder="Add an interest"
            />
            <TagSection
              icon="icon-subjects.png"
              title="My Subjects"
              tags={view.subjects}
              editing={editing}
              onAdd={addTag('subjects')}
              onRemove={removeTag('subjects')}
              placeholder="Add a subject"
            />
          </div>

          <div className="lg:col-span-3">
            <ScheduleChart id="schedule-title" blocks={defaultSchedule} />
          </div>
        </div>
      </Container>
    </main>
  )
}
