import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiTrendingUp } from 'react-icons/fi'
import { fetchTrending } from '../services/api'
import { addToHistory } from '../store/slices/userDataSlice'
import { fmtCount, avatarColor } from '../utils/helpers'
import Thumbnail from '../components/common/Thumbnail'
import { SearchSkeleton } from '../components/common/Skeletons'
const TABS = ['Now','Music','Gaming','Movies']
const TrendingPage = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('Now')
  useEffect(()=>{setLoading(true);fetchTrending().then(d=>{setVideos(d);setLoading(false)})},[tab])
  const open = v => { dispatch(addToHistory(v)); navigate(`/watch/${v.id}`,{state:{video:v}}) }
  return (
    <div className="max-w-5xl px-4 lg:px-8 py-6">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-yt-text"><FiTrendingUp size={26} className="text-yt-red"/> Trending</h1>
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">{TABS.map(t=><button key={t} className={`chip ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
      <div className="space-y-0">
        {loading ? Array(8).fill(0).map((_,i)=><SearchSkeleton key={i}/>)
          : videos.map((v,i)=>(
            <div key={v.id} className="flex gap-4 sm:gap-6 py-5 border-b border-gray-100 dark:border-yt-border cursor-pointer group" onClick={()=>open(v)}>
              <div className="hidden sm:flex flex-col items-center justify-center w-10 flex-shrink-0"><span className="text-2xl font-bold text-gray-200 dark:text-yt-border">#{i+1}</span></div>
              <div className="relative w-48 sm:w-72 aspect-video rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-yt-surface">
                <Thumbnail src={v.thumbnail} title={v.title} duration={v.duration}/>
                {i<3&&<div className="absolute top-2 left-2 bg-yt-red/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">🔥 Trending</div>}
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <h3 className="text-base sm:text-lg font-normal line-clamp-2 text-gray-900 dark:text-yt-text group-hover:text-yt-blue transition-colors">{v.title}</h3>
                <div className="flex items-center gap-2 mt-2"><div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0" style={{background:avatarColor(v.channel)}}>{v.channel[0]}</div><span className="text-sm text-gray-500 dark:text-yt-text2">{v.channel}</span></div>
                <p className="text-sm text-gray-400 dark:text-yt-text3 mt-1">{fmtCount(v.views)} views · {v.time}</p>
                <p className="text-sm text-gray-500 dark:text-yt-text2 mt-2 line-clamp-2 hidden sm:block">{v.description.split('\n')[0]}</p>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}
export default TrendingPage
