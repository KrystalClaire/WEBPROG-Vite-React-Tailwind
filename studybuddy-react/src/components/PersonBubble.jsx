export default function PersonBubble({ photo, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-[88px] shrink-0 text-center sm:w-[104px]"
    >
      <img
        src={photo}
        alt=""
        className="mx-auto size-[80px] rounded-full border-[3px] border-white object-cover shadow-md ring-2 ring-primary/40 transition-transform group-hover:scale-105 group-hover:ring-primary sm:size-[96px]"
      />
      <span className="mt-2.5 block font-display text-base font-medium sm:text-lg">{label}</span>
    </button>
  )
}
