import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiBell } from 'react-icons/fi'
import { toggleSubscription } from '../store/slices/userDataSlice'
import { fetchChannelVideos } from '../services/api'
import { fmtCount, avatarColor } from '../utils/helpers'
import VideoGrid from '../components/video/VideoGrid'
const TABS = ['Home','Videos','Shorts','Live','Playlists','Community']
const ChannelPage = () => {
  const { name } = useParams()
  const dispatch = useDispatch()
  const subs = useSelector(s => s.userData.subscriptions)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('Videos')
  const isSubscribed = subs.includes(name)
  useEffect(()=>{setLoading(true);fetchChannelVideos(name).then(d=>{setVideos(d);setLoading(false)})},[name])
  return (
    <div>
      <div className="h-32 sm:h-44 w-full" style={{background:`linear-gradient(135deg, ${avatarColor(name)}cc, #0f0f0f)`}}/>
      <div className="px-4 lg:px-8 py-4 flex flex-col sm:flex-row gap-4 sm:items-end">
        <div className="-mt-12 sm:-mt-16 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl border-4 border-white dark:border-yt-dark flex-shrink-0" style={{background:avatarColor(name)}}>{(name||'C')[0]}</div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-yt-text">{name}<span className="ml-2 text-gray-400 text-base">✓</span></h1>
          <p className="text-sm text-gray-500 dark:text-yt-text2 mt-0.5">@{name?.toLowerCase().replace(/\s+/g,'')} · {fmtCount(1200000)} subscribers · {videos.length} videos</p>
        </div>
        <button className={`btn-sub self-start sm:self-auto ${isSubscribed?'subbed':''}`} onClick={()=>dispatch(toggleSubscription(name))}>{isSubscribed?<><FiBell size={15}/> Subscribed</>:'Subscribe'}</button>
      </div>
      <div className="flex border-b border-gray-100 dark:border-yt-border px-4 lg:px-8 overflow-x-auto scrollbar-hide">
        {TABS.map(t=><button key={t} className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab===t?'border-gray-900 dark:border-yt-text text-gray-900 dark:text-yt-text':'border-transparent text-gray-500 dark:text-yt-text2 hover:text-gray-800 dark:hover:text-yt-text'}`} onClick={()=>setTab(t)}>{t}</button>)}
      </div>
      <VideoGrid videos={videos} loading={loading} skeletonCount={8}/>
      {!loading&&videos.length===0&&<div className="text-center py-20 text-gray-400 dark:text-yt-text3"><p className="text-5xl mb-4">📹</p><p className="text-lg">No videos yet</p></div>}
    </div>
  )
}
export default ChannelPage
