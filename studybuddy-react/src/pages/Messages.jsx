import { useEffect, useRef, useState } from 'react'
import Container from '../components/Container'
import MessageBubble from '../components/MessageBubble'
import MessageComposer from '../components/MessageComposer'
import SearchBar from '../components/SearchBar'
import ThreadItem from '../components/ThreadItem'

export default function Messages({ threads, initialThreadId, onSend, onRead, onOpenPerson }) {
  const [activeId, setActiveId] = useState(initialThreadId ?? threads[0]?.id)
  const [query, setQuery] = useState('')
  const [chatOpen, setChatOpen] = useState(Boolean(initialThreadId)) // mobile: list vs chat
  const searchRef = useRef(null)
  const historyRef = useRef(null)

  const active = threads.find((t) => t.id === activeId) ?? threads[0]
  const needle = query.trim().toLowerCase()
  const visibleThreads = threads.filter(
    (t) =>
      t.name.toLowerCase().includes(needle) ||
      t.messages.some((m) => m.text.toLowerCase().includes(needle)),
  )

  // Keep the newest message in view
  useEffect(() => {
    const el = historyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [active.id, active.messages.length])

  const selectThread = (id) => {
    setActiveId(id)
    setChatOpen(true)
    onRead(id)
  }

  return (
    <main className="min-h-[calc(100vh_-_120px)] bg-soft pb-10 pt-[26px] sm:min-h-[calc(100vh_-_82px)] sm:pb-[46px] sm:pt-[34px]">
      <Container>
        <div className="mb-6 flex items-center justify-between gap-6 sm:items-end">
          <div>
            <p className="mb-[5px] hidden text-[0.78rem] font-bold uppercase tracking-[0.13em] text-accent sm:block">
              Your study circle
            </p>
            <h1 className="font-display text-[clamp(2.1rem,3vw,2.8rem)] font-semibold tracking-tight">Messages</h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setChatOpen(false)
              searchRef.current?.focus()
            }}
            aria-label="New message"
            className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-full bg-primary px-3.5 text-[0.88rem] font-bold text-white sm:px-5"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">New message</span>
          </button>
        </div>

        <section
          aria-label="Messages inbox"
          className="overflow-hidden rounded-[20px] border border-primary/25 bg-card shadow-[0_22px_60px_rgba(31,42,68,0.09)] sm:grid sm:h-[min(720px,calc(100vh_-_190px))] sm:min-h-[590px] sm:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] sm:grid-rows-[minmax(0,1fr)] sm:rounded-[26px] lg:grid-cols-[minmax(320px,390px)_minmax(0,1fr)]"
        >
          {/* Inbox */}
          <aside
            aria-label="Conversations"
            className={`${chatOpen ? 'hidden' : 'flex'} min-h-0 min-w-0 flex-col border-primary/15 px-3 pb-[18px] pt-[22px] sm:flex sm:border-r lg:px-[18px]`}
          >
            <SearchBar
              id="message-search"
              inputRef={searchRef}
              value={query}
              onChange={setQuery}
              placeholder="Search conversations"
            />

            <div className="grid grid-cols-4 gap-2 border-b border-primary/10 px-0.5 pb-4 pt-[18px]">
              {threads.slice(0, 4).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectThread(t.id)}
                  className="flex min-w-0 flex-col items-center gap-1.5 font-display text-xs font-semibold leading-none text-ink"
                >
                  <img src={t.photo} alt="" className="size-12 rounded-full border-2 border-white object-cover ring-1 ring-primary/35" />
                  <span>{t.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            <div className="flex max-h-[520px] min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-[3px] pb-[3px] pt-3.5 sm:max-h-none">
              {visibleThreads.map((t) => (
                <ThreadItem key={t.id} thread={t} active={t.id === active.id} onSelect={selectThread} />
              ))}
              {visibleThreads.length === 0 && <p className="px-2 text-sm text-muted">No conversations found.</p>}
            </div>
          </aside>

          {/* Chat */}
          <article
            aria-labelledby="chat-title"
            className={`${chatOpen ? 'grid' : 'hidden'} h-[600px] min-h-0 min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] bg-soft sm:grid sm:h-auto`}
          >
            <header className="flex min-h-[82px] items-center gap-3.5 border-b border-primary/15 bg-card/90 px-4 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Back to conversations"
                className="inline-flex size-9 items-center justify-center rounded-full sm:hidden"
              >
                <img src="/images/ui/back.png" alt="" className="h-6 w-[22px] object-contain dark:invert" />
              </button>
              <img src={active.photo} alt="" className="size-[50px] shrink-0 rounded-full border-2 border-white object-cover ring-1 ring-primary/35" />
              <div className="min-w-0 flex-1">
                <h2 id="chat-title" className="mb-[3px] truncate font-display text-[1.1rem] font-semibold leading-tight">{active.name}</h2>
                <p className="flex items-center gap-[7px] text-xs text-muted">
                  <span className={`size-2 rounded-full ${active.online ? 'bg-active' : 'bg-offline'}`} />
                  {active.online ? 'Active now' : 'Offline'}
                </p>
              </div>
              {active.personId && (
                <button
                  type="button"
                  onClick={() => onOpenPerson(active.personId)}
                  aria-label={`View ${active.name}’s profile`}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-primary/35 bg-card text-primary dark:text-lavender"
                >
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </header>

            <div ref={historyRef} className="min-h-0 min-w-0 overflow-y-auto px-5 py-6 lg:px-[52px]">
              <p className="mb-6 flex items-center gap-3.5 text-[0.72rem] text-muted before:h-px before:flex-1 before:bg-primary/15 after:h-px after:flex-1 after:bg-primary/15">
                <span>Today</span>
              </p>
              {active.messages.map((m) => (
                <MessageBubble key={m.id} message={m} photo={active.photo} name={active.name} />
              ))}
              {active.messages.length === 0 && (
                <p className="text-center text-sm text-muted">No messages yet. Say hi to {active.name.split(' ')[0]}!</p>
              )}
            </div>

            <MessageComposer name={active.name} onSend={(text) => onSend(active.id, text)} />
          </article>
        </section>
      </Container>
    </main>
  )
}
