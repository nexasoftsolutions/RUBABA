import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react'

function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setFormMessage('Admin authentication is not configured yet. Contact your system administrator.')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8f6] px-4 py-8 text-[#123b27]">
      <section className="w-full max-w-[360px] rounded-2xl border border-dashed border-[#9a87ff] bg-white px-4 py-5 shadow-[0_6px_24px_rgb(22_57_37_/_4%)] sm:px-5 sm:py-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-[8px] bg-[#176b2d] text-white">
              <ShieldCheck size={19} aria-hidden="true" />
            </span>
            <span className="text-sm font-bold tracking-[-0.02em] text-[#12602a]">Sabz Civic Admin</span>
          </div>
          <span className="mt-2 rounded-full bg-[#fff0df] px-2.5 py-1 text-[9px] font-semibold text-[#974d19]">Authorized Staff Only</span>
          <h1 className="mb-0 mt-3 text-base font-semibold text-[#123b27]">Admin Portal Sign In</h1>
          <p className="mb-0 mt-1 max-w-[290px] text-[10px] leading-relaxed text-[#587264]">
            Manage tree orders, Union Councils, SafePay verifications, and volunteer applications.
          </p>
        </div>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <label className="block text-[10px] font-semibold text-[#254534]">
            Admin Email
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              type="email"
              name="email"
              autoComplete="username"
              placeholder="admin@sabzcivic.org"
              required
            />
          </label>

          <label className="block text-[10px] font-semibold text-[#254534]">
            Password
            <span className="relative mt-1.5 block">
              <input
                className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 pr-10 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
                type={passwordVisible ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                placeholder="Enter admin password"
                required
              />
              <button
                className="absolute inset-y-0 right-0 grid w-10 place-items-center rounded-r-[8px] border-0 bg-transparent text-[#587264] hover:text-[#176b2d]"
                type="button"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
              </button>
            </span>
          </label>

          <button className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#176b2d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d]" type="submit">
            <LockKeyhole size={14} aria-hidden="true" />
            Sign In to Admin Panel
          </button>
          {formMessage && <p className="m-0 text-[11px] leading-relaxed text-[#974d19]" role="alert">{formMessage}</p>}
        </form>

        <p className="mb-0 mt-3 border-t border-[#e8eee9] pt-3 text-center text-[9px] leading-relaxed text-[#476253]">
          Public citizen logins are disabled on this route.
        </p>
      </section>
    </main>
  )
}

export default LoginPage
