import { useState } from 'react'
import BackLink from '../components/BackLink'
import TextField from '../components/TextField'

const initialForm = { username: '', password: '', remember: false }

function validate({ username, password }) {
  const errors = {}
  if (!username.trim()) errors.username = 'Please enter your username.'
  if (!password) errors.password = 'Please enter your password.'
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters.'
  return errors
}

export default function Login({ onBack, onSuccess }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    const next = { ...form, [name]: type === 'checkbox' ? checked : value }
    setForm(next)
    // Re-validate live once the user has already seen errors
    if (Object.keys(errors).length > 0) setErrors(validate(next))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) onSuccess()
  }

  return (
    <main className="relative grid min-h-screen place-items-center bg-warm px-6 py-10">
      <BackLink onClick={onBack} label="Back to landing page" className="absolute left-0 top-0 m-4" />
      <img src="/svg/decorative/star-mid-left.svg" alt="" aria-hidden="true" className="absolute left-[8%] top-[15%] w-10 lg:left-[calc(50%_-_310px)] lg:top-[24%] lg:w-12" />
      <img src="/svg/decorative/heart-large.svg" alt="" aria-hidden="true" className="absolute bottom-[25%] right-[7%] w-[42px] lg:bottom-[22%] lg:right-[calc(50%_-_315px)] lg:w-12" />

      <section className="relative w-full max-w-[480px] rounded-[30px] px-[22px] py-7 sm:border sm:border-primary/20 sm:bg-card/30 sm:px-11 sm:py-10">
        <img src="/images/ui/compact-logo.png" alt="Study Buddy" className="mx-auto mb-[22px] block w-[150px] object-contain dark:brightness-125" />
        <h1 className="text-center font-display text-4xl font-bold leading-none sm:text-[2.65rem]">Log in</h1>
        <p className="mb-[34px] mt-2 text-center">Welcome back, Study Buddy!</p>

        <form onSubmit={handleSubmit} noValidate>
          <TextField
            id="username"
            name="username"
            label="Username"
            autoComplete="username"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
            className="mb-4"
          />
          <TextField
            id="password"
            name="password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            className="mb-2"
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPassword((shown) => !shown)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className={`absolute right-2.5 top-[23px] -translate-y-1/2 ${showPassword ? '' : 'opacity-60'}`}
              >
                <img src="/images/ui/password-eye.png" alt="" className="size-7 object-contain dark:invert" />
              </button>
            }
          />

          <div className="mb-3 mt-3 flex items-center justify-between gap-3">
            <label className="flex items-center gap-2 font-semibold">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
                className="size-4 accent-primary"
              />
              Remember me
            </label>
            <a href="#" onClick={(e) => e.preventDefault()} className="font-semibold text-accent no-underline hover:underline">
              Forgot Password?
            </a>
          </div>

          <div className="my-[30px] flex justify-center gap-[34px]" aria-label="Social login options">
            {[
              ['Google', 'social-google.png'],
              ['Facebook', 'social-facebook.png'],
              ['Apple', 'social-apple.png'],
            ].map(([name, file]) => (
              <button key={name} type="button" aria-label={`Continue with ${name}`} className="h-[52px] w-[54px] overflow-hidden">
                <img src={`/images/ui/${file}`} alt="" className="size-full object-contain" />
              </button>
            ))}
          </div>

          <button type="submit" className="min-h-[46px] w-full rounded-full bg-primary font-semibold text-white transition-colors hover:bg-[#30265f]">
            Log in
          </button>
          <p className="mb-0 mt-3 text-center font-semibold">
            Don’t have an account?{' '}
            <a href="#" onClick={(e) => e.preventDefault()} className="text-accent no-underline hover:underline">
              Sign up
            </a>
          </p>
        </form>
      </section>
    </main>
  )
}
