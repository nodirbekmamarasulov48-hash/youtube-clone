import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiUser, FiSettings, FiLogOut, FiSun, FiMoon } from 'react-icons/fi'
import { logoutThunk } from '../../store/slices/authSlice'
import { toggleTheme, closeAll } from '../../store/slices/uiSlice'
import Avatar from '../common/Avatar'
const ProfileMenu = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(s => s.auth.user)
  const isDark = useSelector(s => s.ui.isDark)
  const go = path => { dispatch(closeAll()); navigate(path) }
  const logout = async () => { await dispatch(logoutThunk()); dispatch(closeAll()); navigate('/') }
  const items = [
    {icon:<FiUser size={18}/>,label:'Your channel',action:()=>go(`/channel/${encodeURIComponent(user?.name||'')}`)},
    {icon:<FiSettings size={18}/>,label:'Settings',action:()=>go('/settings')},
    {icon:isDark?<FiSun size={18}/>:<FiMoon size={18}/>,label:`${isDark?'Light':'Dark'} mode`,action:()=>dispatch(toggleTheme())},
    {icon:<FiLogOut size={18}/>,label:'Sign out',action:logout,red:true},
  ]
  return (
    <div className="fixed top-16 right-2 w-72 bg-white dark:bg-yt-dark border border-gray-200 dark:border-yt-border rounded-xl shadow-2xl z-50 animate-scale-in overflow-hidden">
      <div className="flex gap-3 items-center px-4 py-4 border-b border-gray-100 dark:border-yt-border">
        <Avatar name={user?.name} src={user?.avatar} size={40}/>
        <div className="min-w-0"><p className="font-semibold text-sm text-gray-900 dark:text-yt-text truncate">{user?.name}</p><p className="text-xs text-gray-400 dark:text-yt-text2 truncate">{user?.email}</p><button className="text-xs text-yt-blue mt-0.5 hover:underline" onClick={()=>go('/settings')}>Manage account</button></div>
      </div>
      {items.map(item=>(
        <button key={item.label} className={`flex items-center gap-3 w-full px-4 py-3 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-white/5 ${item.red?'text-red-500':'text-gray-800 dark:text-yt-text'}`} onClick={item.action}>{item.icon}{item.label}</button>
      ))}
    </div>
  )
}
export default ProfileMenu
