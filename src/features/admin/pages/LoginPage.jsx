import { Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react'
import { getAdminRouteId } from '../adminRouteId.js'
import { useMutation } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'

function LoginPage() {

  const [passwordVisible, setPasswordVisible] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    defaultValues: { email: '', password: '' },
  })

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error

      if (data.user?.app_metadata?.role !== 'admin') {
        const { error: signOutError } = await supabase.auth.signOut()
        if (signOutError) {
          throw new Error(`This account is not an admin, and sign-out failed: ${signOutError.message}`)
        }
        throw new Error('This account does not have the admin role.')
      }

      return data.user
    },
    onSuccess: (user) => navigate(`/admin/dashboard/${getAdminRouteId(user)}`, { replace: true }),
  })

  const googleLoginMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/admin/dashboard`,
        },
      })

      if (error) throw error
    },
  })

  useEffect(() => {
    let isMounted = true

    async function checkExistingSession() {
      const { data, error } = await supabase.auth.getSession()

      if (error) {
        if (isMounted) setAuthMessage(error.message)
        return
      }

      const user = data.session?.user
      if (!user) return

      if (user.app_metadata?.role === 'admin') {
        navigate(`/admin/dashboard/${getAdminRouteId(user)}`, { replace: true })
        return
      }

      const { error: signOutError } = await supabase.auth.signOut()
      if (isMounted) {
        setAuthMessage(
          signOutError
            ? `This account is not an admin, and sign-out failed: ${signOutError.message}`
            : 'This account does not have the admin role.',
        )
      }
    }

    void checkExistingSession()

    return () => {
      isMounted = false
    }
  }, [navigate])

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8f6] px-4 py-8 text-[#123b27]">
      <section className="w-full max-w-90 rounded-2xl border border-dashed border-[#9a87ff] bg-white px-4 py-5 shadow-[0_6px_24px_rgb(22_57_37/4%)] sm:px-5 sm:py-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-[8px] bg-[#176b2d] text-white">
              <ShieldCheck size={19} aria-hidden="true" />
            </span>
            <span className="text-sm font-bold tracking-[-0.02em] text-[#12602a]">Sabz Civic Admin</span>
          </div>
          <span className="mt-2 rounded-full bg-[#fff0df] px-2.5 py-1 text-[9px] font-semibold text-[#974d19]">Authorized Staff Only</span>
          <h1 className="mb-0 mt-3 text-base font-semibold text-[#123b27]">Admin Portal Sign In</h1>
          <p className="mb-0 mt-1 max-w-72.5 text-[10px] leading-relaxed text-[#587264]">
            Manage tree orders, Union Councils, SafePay verifications, and volunteer applications.
          </p>
        </div>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit((values) => loginMutation.mutate(values))} noValidate>
          <label className="block text-[10px] font-semibold text-[#254534]">
            Admin Email
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              type="email"
              autoComplete="username"
              placeholder="admin@sabzcivic.org"
              aria-invalid={Boolean(errors.email)}
              {...register('email', {
                required: 'Enter your admin email.',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
              })}
            />
            {errors.email && <span className="mt-1 block text-[10px] text-[#974d19]" role="alert">{errors.email.message}</span>}
          </label>

          <label className="block text-[10px] font-semibold text-[#254534]">
            Password
            <span className="relative mt-1.5 block">
              <input
                className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 pr-10 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
                type={passwordVisible ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter admin password"
                aria-invalid={Boolean(errors.password)}
                {...register('password', { required: 'Enter your password.' })}
              />
              <button
                className="absolute cursor-pointer inset-y-0 right-0 grid w-10 place-items-center rounded-r-[8px] border-0 bg-transparent text-[#587264] hover:text-[#176b2d]"
                type="button"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
              </button>
            </span>
          </label>

          <button
            className="inline-flex cursor-pointer min-h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#176b2d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d] disabled:cursor-not-allowed disabled:bg-[#a3aaa5] disabled:opacity-100"
            type="submit"
            disabled={!isValid || loginMutation.isPending || googleLoginMutation.isPending}
          >
            <LockKeyhole size={14} aria-hidden="true" />
            {loginMutation.isPending ? 'Signing in…' : 'Sign In to Admin Panel'}
          </button>
          {loginMutation.isError && (
            <p className="m-0 text-[11px] leading-relaxed text-[#974d19]" role="alert">
              {loginMutation.error.message}
            </p>
          )}
        </form>

        <div className="my-3 flex items-center gap-3 text-[9px] text-[#86978c]">
          <span className="h-px flex-1 bg-[#e8eee9]" />
          <span>OR</span>
          <span className="h-px flex-1 bg-[#e8eee9]" />
        </div>
        <button
          className="inline-flex cursor-pointer min-h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[#e8eee9] bg-white px-4 text-xs font-semibold text-[#254534] transition-colors hover:bg-[#f7faf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d] disabled:cursor-not-allowed disabled:opacity-60"
          type="button"
          disabled={loginMutation.isPending || googleLoginMutation.isPending}
          onClick={() => googleLoginMutation.mutate()}
        >
          <ShieldCheck size={14} aria-hidden="true" />
          {googleLoginMutation.isPending ? 'Connecting to Google…' : 'Continue with Google'}
        </button>
        {googleLoginMutation.isError && (
          <p className="mt-2 text-[11px] leading-relaxed text-[#974d19]" role="alert">
            {googleLoginMutation.error.message}
          </p>
        )}
        {authMessage && <p className="mt-2 text-[11px] leading-relaxed text-[#974d19]" role="alert">{authMessage}</p>}

        <p className="mb-0 mt-3 border-t border-[#e8eee9] pt-3 text-center text-[9px] leading-relaxed text-[#476253]">
          Public citizen logins are disabled on this route.
        </p>
      </section>
    </main>
  )
}

export default LoginPage