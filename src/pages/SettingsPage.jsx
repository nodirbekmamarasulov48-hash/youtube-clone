import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiChevronRight, FiLogOut } from 'react-icons/fi'
import { toggleTheme } from '../store/slices/uiSlice'
import { logoutThunk } from '../store/slices/authSlice'
import Toggle from '../components/common/Toggle'
import Avatar from '../components/common/Avatar'
import toast from 'react-hot-toast'
const SettingsPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(s => s.auth.user)
  const isDark = useSelector(s => s.ui.isDark)
  const [prefs, setPrefs] = useState({autoplay:true,notifications:true,restricted:false,dataSaving:false,location:true})
  const tog = k => v => setPrefs(p=>({...p,[k]:v}))
  const logout = async () => { await dispatch(logoutThunk()); toast.success('Signed out'); navigate('/') }
  const Section = ({title,children}) => <div className="bg-white dark:bg-yt-surface2 rounded-2xl overflow-hidden border border-gray-100 dark:border-yt-border mb-5"><div className="px-6 py-4 font-semibold text-base border-b border-gray-100 dark:border-yt-border text-gray-900 dark:text-yt-text">{title}</div>{children}</div>
  const Item = ({label,desc,right}) => <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50 dark:border-yt-border last:border-0"><div><p className="text-sm font-medium text-gray-800 dark:text-yt-text">{label}</p>{desc&&<p className="text-xs text-gray-400 dark:text-yt-text3 mt-0.5">{desc}</p>}</div><div className="flex-shrink-0 ml-4">{right}</div></div>
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-yt-text">Settings</h1>
      {user&&<Section title="Account"><div className="flex items-center gap-4 px-6 py-5 border-b border-gray-50 dark:border-yt-border"><Avatar name={user.name} src={user.avatar} size={56}/><div className="flex-1 min-w-0"><p className="font-semibold text-gray-900 dark:text-yt-text">{user.name}</p><p className="text-sm text-gray-400 dark:text-yt-text3 truncate">{user.email}</p><button className="text-xs text-yt-blue mt-1 hover:underline font-medium">Manage your Google Account</button></div></div></Section>}
      <Section title="Appearance"><Item label="Dark mode" desc="Reduces eye strain in low-light environments" right={<Toggle on={isDark} onChange={()=>dispatch(toggleTheme())}/>}/></Section>
      <Section title="Playback & performance"><Item label="Autoplay" desc="Automatically plays the next video" right={<Toggle on={prefs.autoplay} onChange={tog('autoplay')}/>}/><Item label="Data saving mode" desc="Reduces video quality to save data" right={<Toggle on={prefs.dataSaving} onChange={tog('dataSaving')}/>}/></Section>
      <Section title="Privacy"><Item label="Restricted mode" desc="Filters potentially mature content" right={<Toggle on={prefs.restricted} onChange={tog('restricted')}/>}/><Item label="Location" desc="Used to personalise recommendations" right={<Toggle on={prefs.location} onChange={tog('location')}/>}/><Item label="Notifications" desc="Manage notification preferences" right={<Toggle on={prefs.notifications} onChange={tog('notifications')}/>}/></Section>
      <Section title="About">{['Privacy Policy','Terms of Service','About YouTube','Help','Send Feedback'].map(item=><Item key={item} label={item} right={<FiChevronRight size={18} className="text-gray-400"/>}/>)}</Section>
      {user&&<button className="flex items-center gap-2 text-yt-red font-medium text-sm hover:underline mt-2" onClick={logout}><FiLogOut size={16}/> Sign out of YouTube</button>}
    </div>
  )
}
export default SettingsPage
