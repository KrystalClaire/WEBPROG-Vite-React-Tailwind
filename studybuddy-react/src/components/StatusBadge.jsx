export default function StatusBadge({ status }) {
  const isActive = status === 'active'
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-px text-[0.68rem] text-white ${
        isActive ? 'bg-active' : 'bg-offline'
      }`}
    >
      {isActive ? 'Active' : 'Offline'}
    </span>
  )
}
