import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { closeAll } from '../../store/slices/uiSlice'
import { useTheme } from '../../hooks'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import NotifPanel from '../ui/NotifPanel'
import ProfileMenu from '../ui/ProfileMenu'
const Layout = () => {
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const { sidebarCollapsed, showNotif, showProfile } = useSelector(s => s.ui)
  const user = useSelector(s => s.auth.user)
  useTheme()
  useEffect(()=>{dispatch(closeAll())},[pathname])
  return (
    <div onClick={e=>{
      if(!e.target.closest('[data-panel="notif"]')&&!e.target.closest('[aria-label="Notifications"]')&&showNotif)dispatch(closeAll())
      if(!e.target.closest('[data-panel="profile"]')&&!e.target.closest('[aria-label="Account"]')&&showProfile)dispatch(closeAll())
    }}>
      <Navbar/>
      <Sidebar/>
      <main className={`min-h-screen pt-14 transition-all duration-300 md:ml-60 ${sidebarCollapsed?'md:ml-[72px]':''}`}>
        <Outlet/>
      </main>
      {showNotif&&<div data-panel="notif"><NotifPanel/></div>}
      {showProfile&&user&&<div data-panel="profile"><ProfileMenu/></div>}
    </div>
  )
}
export default Layout
