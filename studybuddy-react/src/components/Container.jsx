export default function Container({ children, className = '' }) {
  return (
    <div
      className={`mx-auto w-[min(calc(100%_-_2rem),1280px)] lg:w-[min(calc(100%_-_3rem),1280px)] ${className}`}
    >
      {children}
    </div>
  )
}
