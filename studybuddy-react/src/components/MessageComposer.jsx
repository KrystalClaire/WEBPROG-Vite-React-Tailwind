import { useState } from 'react'

// Controlled message box. Lifts the finished text up through `onSend`.
export default function MessageComposer({ name, onSend }) {
  const [draft, setDraft] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    onSend(text)
    setDraft('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-4 mb-5 flex items-center gap-2.5 rounded-full border border-line/40 bg-card px-[9px] py-2 focus-within:border-accent focus-within:ring-[3px] focus-within:ring-lavender/20 sm:mx-6"
    >
      <label htmlFor="message-input" className="sr-only">
        Message {name}
      </label>
      <input
        id="message-input"
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Write a message…"
        autoComplete="off"
        className="min-h-10 min-w-0 flex-1 border-0 bg-transparent pl-3 text-[0.88rem] text-ink outline-0"
      />
      <button
        type="submit"
        aria-label="Send message"
        disabled={!draft.trim()}
        className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-full bg-primary text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m4 4 17 8-17 8 3-8-3-8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 12h14" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
    </form>
  )
}
