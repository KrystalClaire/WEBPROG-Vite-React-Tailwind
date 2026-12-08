// `as="label"` for radio rows, default `div` for plain link rows.
export default function SettingRow({ as: Tag = 'div', icon, title, subtitle, children }) {
  return (
    <Tag className="flex min-h-[66px] items-center gap-3.5 border-b border-line/40 px-[18px] py-[9px] last:border-b-0">
      {icon && <img src={`/images/ui/${icon}`} alt="" className="size-[30px] object-contain" />}
      <span className="flex-1">
        <strong className="block font-display">{title}</strong>
        <small className="block font-display text-[0.72rem] leading-snug">{subtitle}</small>
      </span>
      {children}
    </Tag>
  )
}
