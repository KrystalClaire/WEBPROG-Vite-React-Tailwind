import { useEffect } from 'react'

export default function LogoutModal({ open, onCancel, onConfirm }) {
  // Close on Escape while the dialog is open
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[500px] rounded-[30px] border border-line bg-card p-8 text-center text-ink md:p-12"
      >
        <div aria-hidden="true" className="text-[2.6rem] leading-none">↪</div>
        <h2 id="logout-title" className="mt-2 font-display text-[2.5rem] font-medium">Log out?</h2>
        <p>You’ll need to sign in again to<br />access your account.</p>
        <div className="mt-4 flex justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-[10px] border border-primary px-6 py-2 font-semibold text-primary hover:bg-primary hover:text-white dark:border-lavender dark:text-lavender"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[46px] rounded-full bg-primary px-6 font-semibold text-white hover:bg-[#30265f]"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}
