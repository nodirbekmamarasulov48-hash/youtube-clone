import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginThunk, registerThunk, clearError } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

const AuthPage = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, loading, error } = useSelector(s => s.auth)
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { if (user) navigate('/') }, [user])
  useEffect(() => { dispatch(clearError()) }, [mode])
  useEffect(() => { if (error) toast.error(error) }, [error])

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async () => {
    const result = await dispatch(
      mode === 'login' ? loginThunk(form) : registerThunk(form)
    )
    if (!result.error) {
      toast.success(mode === 'login' ? 'Welcome back! 👋' : 'Account created! 🎉')
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] p-4">
      <div className="w-full max-w-[400px] bg-[#1a1a1a] border border-[#303030] rounded-2xl overflow-hidden shadow-2xl animate-fade-in">

        {/* ── Top red bar ───────────────────────────── */}
        <div className="h-1.5 bg-gradient-to-r from-yt-red via-red-400 to-yt-red" />

        <div className="p-8 sm:p-10">

          {/* ── Logo ─────────────────────────────────── */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-2 mb-5">
              {/* Official-style YouTube logo */}
              <svg width="36" height="25" viewBox="0 0 36 25">
                <rect width="36" height="25" rx="6" fill="#FF0000"/>
                <polygon points="14,6 27,12.5 14,19" fill="white"/>
              </svg>
              <span className="text-2xl font-bold text-white tracking-tight">YouTube</span>
            </div>

            <h1 className="text-xl font-semibold text-white text-center">
              {mode === 'login' ? 'Sign in' : 'Create account'}
            </h1>
            <p className="text-sm text-[#aaaaaa] mt-1 text-center">
              {mode === 'login' ? 'to continue to YouTube' : 'Join YouTube today'}
            </p>
          </div>

          {/* ── Form fields ──────────────────────────── */}
          <div className="space-y-4">
            {mode === 'register' && (
              <div className="relative">
                <input
                  type="text"
                  placeholder=" "
                  value={form.name}
                  onChange={set('name')}
                  autoFocus
                  className="peer w-full h-14 px-4 pt-4 bg-[#121212] border border-[#303030] rounded-lg
                             text-white text-sm outline-none
                             focus:border-yt-blue transition-colors"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#717171]
                                  peer-focus:top-3 peer-focus:text-xs peer-focus:text-yt-blue
                                  peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-xs
                                  transition-all duration-200 pointer-events-none">
                  Full name
                </label>
              </div>
            )}

            <div className="relative">
              <input
                type="email"
                placeholder=" "
                value={form.email}
                onChange={set('email')}
                autoFocus={mode === 'login'}
                className="peer w-full h-14 px-4 pt-4 bg-[#121212] border border-[#303030] rounded-lg
                           text-white text-sm outline-none
                           focus:border-yt-blue transition-colors"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#717171]
                                peer-focus:top-3 peer-focus:text-xs peer-focus:text-yt-blue
                                peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-xs
                                transition-all duration-200 pointer-events-none">
                Email
              </label>
            </div>

            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                placeholder=" "
                value={form.password}
                onChange={set('password')}
                onKeyDown={e => e.key === 'Enter' && submit()}
                className="peer w-full h-14 px-4 pt-4 pr-12 bg-[#121212] border border-[#303030] rounded-lg
                           text-white text-sm outline-none
                           focus:border-yt-blue transition-colors"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#717171]
                                peer-focus:top-3 peer-focus:text-xs peer-focus:text-yt-blue
                                peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-xs
                                transition-all duration-200 pointer-events-none">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPass(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#717171] hover:text-white transition-colors text-xs font-medium"
              >
                {showPass ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* ── Forgot password (login only) ─────────── */}
          {mode === 'login' && (
            <div className="text-right mt-2">
              <button className="text-xs text-yt-blue hover:underline">Forgot password?</button>
            </div>
          )}

          {/* ── Submit button ─────────────────────────── */}
          <button
            onClick={submit}
            disabled={loading}
            className="w-full mt-6 h-12 rounded-lg font-semibold text-sm text-white
                       bg-yt-red hover:bg-red-600
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200 flex items-center justify-center gap-2
                       shadow-lg shadow-red-900/30"
          >
            {loading && (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {loading
              ? 'Please wait…'
              : mode === 'login' ? 'Sign in' : 'Create account'
            }
          </button>

          {/* ── Divider ───────────────────────────────── */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#303030]" />
            <span className="text-xs text-[#717171]">or continue with</span>
            <div className="flex-1 h-px bg-[#303030]" />
          </div>

          {/* ── Google button ─────────────────────────── */}
          <button className="w-full h-11 rounded-lg border border-[#303030] bg-transparent
                             text-sm text-white font-medium
                             flex items-center justify-center gap-3
                             hover:bg-white/5 transition-colors">
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.5 1.2 8.9 3.2l6.6-6.6C35.4 2.5 30 0 24 0 14.7 0 6.7 5.4 2.9 13.3l7.7 6C12.5 13 17.9 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.9 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.9c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.3-10.1 7.3-17z"/>
              <path fill="#FBBC05" d="M10.6 28.7A14.5 14.5 0 0 1 9.5 24c0-1.7.3-3.3.8-4.7l-7.7-6A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l8-6z"/>
              <path fill="#34A853" d="M24 48c6 0 11-2 14.7-5.4l-7.5-5.8C29.4 38.5 27 39.5 24 39.5c-6.1 0-11.3-4.1-13.2-9.7l-8 6.2C6.7 43 14.7 48 24 48z"/>
            </svg>
            Google
          </button>

          {/* ── Switch mode ───────────────────────────── */}
          <p className="text-center text-sm text-[#aaaaaa] mt-6">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            {' '}
            <button
              className="text-yt-blue font-medium hover:underline"
              onClick={() => setMode(m => m === 'login' ? 'register' : 'login')}
            >
              {mode === 'login' ? 'Create account' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
