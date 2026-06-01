import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiYoutube } from 'react-icons/fi'
import { fetchVideos } from '../services/api'
import { avatarColor } from '../utils/helpers'
import VideoGrid from '../components/video/VideoGrid'
const SubscriptionsPage = () => {
  const navigate = useNavigate()
  const user = useSelector(s => s.auth.user)
  const subs = useSelector(s => s.userData.subscriptions)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    if(!user){setLoading(false);return}
    fetchVideos({category:'All'}).then(({videos:v})=>{setVideos(subs.length?v.filter(vid=>subs.includes(vid.channel)):v);setLoading(false)})
  },[user,subs])
  if(!user) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8 text-center">
      <FiYoutube size={72} className="text-gray-200 dark:text-yt-border"/>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-yt-text">Don't miss new videos</h2>
      <p className="text-gray-500 dark:text-yt-text2 max-w-sm text-sm">Sign in to see updates from your favourite YouTube channels.</p>
      <button className="btn-sub" onClick={()=>navigate('/auth')}>Sign in</button>
    </div>
  )
  return (
    <div>
      {subs.length>0&&(
        <div className="flex gap-3 px-4 lg:px-6 py-4 overflow-x-auto scrollbar-hide border-b border-gray-100 dark:border-yt-border">
          {subs.map(ch=>(
            <button key={ch} className="flex flex-col items-center gap-1.5 flex-shrink-0 group" onClick={()=>navigate(`/channel/${encodeURIComponent(ch)}`)}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ring-2 ring-transparent group-hover:ring-yt-blue transition-all" style={{background:avatarColor(ch)}}>{ch[0]}</div>
              <span className="text-[11px] text-gray-600 dark:text-yt-text2 w-14 text-center truncate">{ch}</span>
            </button>
          ))}
        </div>
      )}
      {videos.length===0&&!loading
        ? <div className="text-center py-24 text-gray-400 dark:text-yt-text3 px-8"><FiYoutube size={64} className="mx-auto mb-4 opacity-20"/><p className="text-xl font-medium mb-2">No subscriptions yet</p><p className="text-sm">Subscribe to channels to see their latest videos here.</p></div>
        : <VideoGrid videos={videos} loading={loading}/>
      }
    </div>
  )
}
export default SubscriptionsPage
