import { useDispatch, useSelector } from 'react-redux'
import { markAllRead, markNotifRead } from '../../store/slices/userDataSlice'
import { avatarColor } from '../../utils/helpers'
const NotifPanel = () => {
  const dispatch = useDispatch()
  const notifs = useSelector(s => s.userData.notifications)
  return (
    <div className="fixed top-16 right-2 w-[360px] max-h-[80vh] overflow-y-auto bg-white dark:bg-yt-dark border border-gray-200 dark:border-yt-border rounded-xl shadow-2xl z-50 animate-scale-in">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-yt-border">
        <h2 className="font-bold text-base text-gray-900 dark:text-yt-text">Notifications</h2>
        <button className="text-xs text-yt-blue hover:underline font-medium" onClick={()=>dispatch(markAllRead())}>Mark all read</button>
      </div>
      {notifs.map(n=>(
        <div key={n.id} className={`flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-white/5 ${!n.read?'bg-blue-50/50 dark:bg-white/5':''}`} onClick={()=>dispatch(markNotifRead(n.id))}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{background:avatarColor(n.channel)}}>{n.channel[0]}</div>
          <div className="flex-1"><p className="text-sm text-gray-800 dark:text-yt-text leading-snug">{n.text}</p><p className="text-xs text-gray-400 dark:text-yt-text3 mt-1">{n.time}</p></div>
          {!n.read&&<div className="w-2 h-2 rounded-full bg-yt-blue flex-shrink-0 mt-1.5"/>}
        </div>
      ))}
    </div>
  )
}
export default NotifPanel
