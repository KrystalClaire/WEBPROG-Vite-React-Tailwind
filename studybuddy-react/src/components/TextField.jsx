// Reusable labelled input. Controlled by the parent via `value` + `onChange`.
export default function TextField({ id, label, error, endAdornment, className = '', ...inputProps }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-[7px] block font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`min-h-[46px] w-full rounded-lg border bg-field/80 px-3 text-ink focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20 ${
            error ? 'border-red-500' : 'border-line'
          } ${endAdornment ? 'pr-12' : ''}`}
          {...inputProps}
        />
        {endAdornment}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}
