export default function MessageBubble({ message, photo, name }) {
  const sent = message.from === 'me'
  return (
    <div className={`mb-[18px] flex items-end gap-2.5 ${sent ? 'justify-end' : ''}`}>
      {!sent && (
        <img src={photo} alt={name} className="mb-[19px] size-[30px] shrink-0 rounded-full border-2 border-white object-cover ring-1 ring-primary/35" />
      )}
      <div className="min-w-0">
        <p
          className={`m-0 max-w-[min(510px,65vw)] break-words rounded-[18px] px-4 py-3 text-[0.88rem] leading-normal ${
            sent
              ? 'rounded-br-[5px] bg-primary text-white'
              : 'rounded-bl-[5px] border border-accent/35 bg-card text-ink'
          }`}
        >
          {message.text}
        </p>
        <time className={`mt-[5px] block text-[0.66rem] text-muted ${sent ? 'text-right' : ''}`}>{message.time}</time>
      </div>
    </div>
  )
}
