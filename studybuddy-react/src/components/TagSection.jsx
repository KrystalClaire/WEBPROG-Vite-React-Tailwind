import { useState } from 'react'
import Tag from './Tag'

// A titled group of tags. In `editing` mode tags get an × and an "add" input appears.
export default function TagSection({ icon, title, tags, editing = false, onAdd, onRemove, placeholder = 'Add…' }) {
  const [newTag, setNewTag] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = newTag.trim().toUpperCase()
    if (!value || tags.includes(value)) return
    onAdd(value)
    setNewTag('')
  }

  return (
    <section className="rounded-[20px] border border-line bg-card px-6 py-[22px]">
      <h2 className="mb-[18px] flex items-center gap-3 font-display text-[1.22rem] font-semibold leading-none">
        {icon && <img src={`/images/ui/${icon}`} alt="" className="size-[30px] object-contain" />}
        {title}
      </h2>
      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <Tag key={tag} onRemove={editing ? () => onRemove(tag) : undefined}>
            {tag}
          </Tag>
        ))}
        {tags.length === 0 && <p className="text-sm text-muted">Nothing here yet.</p>}
      </div>
      {editing && (
        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <label htmlFor={`add-${title}`} className="sr-only">
            {placeholder}
          </label>
          <input
            id={`add-${title}`}
            value={newTag}
            maxLength={12}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder={placeholder}
            className="min-w-0 flex-1 rounded-lg border border-line bg-field px-3 py-2 text-sm text-ink"
          />
          <button type="submit" className="rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-[#30265f]">
            Add
          </button>
        </form>
      )}
    </section>
  )
}
