import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  FiMenu, FiSearch, FiMic, FiVideo,
  FiBell, FiSun, FiMoon, FiUser
} from 'react-icons/fi'
import {
  toggleSidebar, toggleMobileSidebar,
  toggleNotif, toggleProfile, toggleTheme,
} from '../../store/slices/uiSlice'
import Avatar from '../common/Avatar'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user }  = useSelector(s => s.auth)
  const { isDark, showNotif, showProfile } = useSelector(s => s.ui)
  const unread    = useSelector(s => s.userData.notifications.filter(n => !n.read).length)

  const [q, setQ]           = useState('')
  const [focused, setFocused] = useState(false)
  const [mobileSearch, setMobileSearch] = useState(false)
  const inputRef = useRef(null)

  const search = e => {
    e.preventDefault()
    if (q.trim()) {
      navigate(`/search?q=${encodeURIComponent(q.trim())}`)
      inputRef.current?.blur()
      setMobileSearch(false)
    }
  }

  const onMenu = () => {
    if (window.innerWidth < 768) dispatch(toggleMobileSidebar())
    else dispatch(toggleSidebar())
  }

  return (
    <header className="fixed inset-x-0 top-0 h-14 bg-white dark:bg-yt-dark z-50 flex items-center px-2 sm:px-4 gap-1 sm:gap-2">

      {/* ── Left: hamburger + logo ─────────────────────── */}
      <div className={`flex items-center gap-1 sm:gap-3 flex-shrink-0 ${mobileSearch ? 'hidden' : 'flex'} sm:flex`}>
        <button className="icon-btn" onClick={onMenu} aria-label="Menu">
          <FiMenu size={20} />
        </button>
        <button
          className="flex items-center gap-0.5 select-none"
          onClick={() => navigate('/')}
          aria-label="YouTube Home"
        >
          {/* YouTube logo — red play icon + wordmark */}
          <svg width="90" height="20" viewBox="0 0 90 20" className="hidden sm:block">
            {/* Red badge */}
            <rect x="0" y="0" width="28" height="20" rx="4" fill="#FF0000"/>
            <polygon points="11,5 22,10 11,15" fill="white"/>
            {/* Wordmark */}
            <text x="32" y="15" fontFamily="'Roboto',Arial,sans-serif" fontWeight="700" fontSize="15" fill="currentColor">YouTube</text>
            <text x="80" y="9" fontFamily="'Roboto',Arial,sans-serif" fontWeight="400" fontSize="8" fill="#909090">UZ</text>
          </svg>
          {/* Mobile: just red play mark */}
          <svg width="28" height="20" viewBox="0 0 28 20" className="sm:hidden">
            <rect x="0" y="0" width="28" height="20" rx="4" fill="#FF0000"/>
            <polygon points="10,5 21,10 10,15" fill="white"/>
          </svg>
        </button>
      </div>

      {/* ── Centre: desktop search ─────────────────────── */}
      <form
        onSubmit={search}
        className={`
          flex-1 max-w-2xl mx-auto
          ${mobileSearch
            ? 'flex w-full'
            : 'hidden sm:flex'
          }
        `}
      >
        <div className={`flex flex-1 border transition-colors duration-200 rounded-none overflow-hidden
          ${focused
            ? 'border-yt-blue'
            : 'border-gray-200 dark:border-yt-border'}`}
        >
          <input
            ref={inputRef}
            type="search"
            placeholder="Search"
            value={q}
            onChange={e => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="flex-1 h-10 px-4 text-sm sm:text-base outline-none
                       bg-white dark:bg-yt-dark
                       text-gray-900 dark:text-yt-text
                       placeholder-gray-400 dark:placeholder-yt-text3"
          />
          <button
            type="submit"
            aria-label="Search"
            className="w-14 sm:w-16 h-10 flex items-center justify-center flex-shrink-0
                       bg-gray-50 dark:bg-yt-surface
                       border-l border-gray-200 dark:border-yt-border
                       hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <FiSearch size={17} className="text-gray-500 dark:text-yt-text2" />
          </button>
        </div>
        {/* Cancel button for mobile search */}
        {mobileSearch && (
          <button
            type="button"
            className="ml-2 text-sm text-gray-600 dark:text-yt-text2 flex-shrink-0"
            onClick={() => { setMobileSearch(false); setQ('') }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* ── Right: action icons ────────────────────────── */}
      <div className={`flex items-center gap-0.5 sm:gap-1 ml-auto ${mobileSearch ? 'hidden' : 'flex'} sm:flex`}>

        {/* Mobile search toggle */}
        <button
          className="icon-btn sm:hidden"
          onClick={() => { setMobileSearch(true); setTimeout(() => inputRef.current?.focus(), 50) }}
          aria-label="Search"
        >
          <FiSearch size={20} />
        </button>

        {/* Mic — desktop only */}
        <button className="icon-btn hidden md:flex" aria-label="Voice search">
          <FiMic size={18} />
        </button>

        {/* Upload */}
        {user && (
          <button className="icon-btn" onClick={() => navigate('/upload')} aria-label="Upload">
            <FiVideo size={20} />
          </button>
        )}

        {/* Notifications */}
        <button
          className="icon-btn relative"
          onClick={() => dispatch(toggleNotif())}
          aria-label="Notifications"
          aria-expanded={showNotif}
        >
          <FiBell size={20} />
          {unread > 0 && (
            <span className="absolute top-0.5 right-0.5 bg-yt-red text-white text-[9px] font-bold min-w-[15px] h-[15px] rounded-full flex items-center justify-center px-0.5 leading-none">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </button>

        {/* Theme toggle */}
        <button className="icon-btn" onClick={() => dispatch(toggleTheme())} aria-label="Toggle theme">
          {isDark ? <FiSun size={19} /> : <FiMoon size={19} />}
        </button>

        {/* Avatar / Sign in */}
        {user ? (
          <button
            className="ml-1 rounded-full flex-shrink-0"
            onClick={() => dispatch(toggleProfile())}
            aria-label="Account"
            aria-expanded={showProfile}
          >
            <Avatar name={user.name} src={user.avatar} size={32} />
          </button>
        ) : (
          <button
            className="ml-1 flex items-center gap-1.5 border border-yt-blue text-yt-blue
                       px-2 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium
                       hover:bg-yt-blue/10 transition-colors flex-shrink-0"
            onClick={() => navigate('/auth')}
          >
            <FiUser size={15} />
            <span className="hidden xs:block sm:block">Sign in</span>
          </button>
        )}
      </div>
    </header>
  )
}

export default Navbar
