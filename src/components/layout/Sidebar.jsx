import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  FiHome, FiPlay, FiYoutube, FiClock, FiThumbsUp,
  FiList, FiTrendingUp, FiMusic, FiMonitor, FiRadio,
  FiSettings, FiHelpCircle
} from 'react-icons/fi'
import { closeMobileSidebar } from '../../store/slices/uiSlice'

const MAIN    = [{icon:FiHome,     label:'Home',          path:'/'},
                 {icon:FiPlay,     label:'Shorts',        path:'/shorts'},
                 {icon:FiYoutube,  label:'Subscriptions', path:'/subscriptions'}]
const LIBRARY = [{icon:FiClock,   label:'History',       path:'/history'},
                 {icon:FiList,    label:'Playlists',     path:'/playlists'},
                 {icon:FiThumbsUp,label:'Liked videos',  path:'/liked'}]
const EXPLORE = [{icon:FiTrendingUp,label:'Trending',    path:'/trending'},
                 {icon:FiMusic,    label:'Music',         path:'/'},
                 {icon:FiMonitor,  label:'Gaming',        path:'/'},
                 {icon:FiRadio,    label:'News',          path:'/'}]
const FOOTER  = [{icon:FiSettings,  label:'Settings',    path:'/settings'},
                 {icon:FiHelpCircle,label:'Help',         path:'/'}]

const Sidebar = () => {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const { pathname }                    = useLocation()
  const { sidebarCollapsed, mobileSidebarOpen } = useSelector(s => s.ui)

  const mini = sidebarCollapsed && !mobileSidebarOpen
  const go   = path => { navigate(path); dispatch(closeMobileSidebar()) }

  /* ── Single sidebar item ─────────────────────────── */
  const Item = ({ icon: Icon, label, path }) => {
    const active = pathname === path
    return (
      <button
        onClick={() => go(path)}
        title={mini ? label : undefined}
        className={[
          // base – always a horizontal row
          'flex items-center gap-4 w-full px-4 rounded-xl mx-auto transition-colors duration-150 text-sm font-medium',
          // normal height / padding
          mini ? 'flex-col gap-0.5 justify-center h-16 px-0 text-[10px]' : 'h-10',
          // active / hover colors
          active
            ? 'bg-gray-100 dark:bg-yt-surface font-semibold'
            : 'hover:bg-gray-100 dark:hover:bg-white/10',
          'text-gray-800 dark:text-yt-text',
        ].join(' ')}
      >
        <Icon size={mini ? 22 : 20} className="flex-shrink-0" />
        <span className="truncate">{label}</span>
      </button>
    )
  }

  const Divider      = () => <div className="h-px bg-gray-100 dark:bg-yt-border my-3 mx-3" />
  const SectionTitle = ({ children }) =>
    mini ? <Divider /> : (
      <p className="px-6 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-yt-text3">
        {children}
      </p>
    )

  return (
    <>
      {/* Mobile backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => dispatch(closeMobileSidebar())}
        />
      )}

      <aside
        className={[
          'fixed left-0 top-14 bottom-0 overflow-y-auto overflow-x-hidden z-40',
          'bg-white dark:bg-yt-dark transition-all duration-300',
          // desktop
          'hidden md:block',
          mini ? 'md:w-[72px]' : 'md:w-60',
          // mobile overlay
          mobileSidebarOpen ? '!block w-60 animate-slide-in shadow-2xl' : '',
        ].join(' ')}
      >
        <nav className="py-3 flex flex-col gap-0.5 px-2">

          {MAIN.map(i => <Item key={i.label} {...i} />)}

          <Divider />
          <SectionTitle>You</SectionTitle>
          {LIBRARY.map(i => <Item key={i.label} {...i} />)}

          <Divider />
          <SectionTitle>Explore</SectionTitle>
          {EXPLORE.map(i => <Item key={i.label} {...i} />)}

          <Divider />
          {FOOTER.map(i => <Item key={i.label} {...i} />)}

          {!mini && (
            <p className="px-4 pt-4 pb-3 text-[11px] text-gray-400 dark:text-yt-text3 leading-6">
              About&nbsp;&nbsp;Press&nbsp;&nbsp;Copyright<br />
              Contact&nbsp;·&nbsp;Creators<br />
              Advertise&nbsp;·&nbsp;Developers<br /><br />
              © 2024 YouTube Clone
            </p>
          )}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
