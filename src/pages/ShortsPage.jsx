import { useState, useEffect } from 'react'
import { fetchShorts } from '../services/api'
import { fmtCount, avatarColor } from '../utils/helpers'
import { Sk } from '../components/common/Skeletons'
const ShortsPage = () => {
  const [shorts, setShorts] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(()=>{fetchShorts().then(d=>{setShorts(d);setLoading(false)})}, [])
  return (
    <div className="px-4 lg:px-6 py-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-yt-text flex items-center gap-2"><span className="text-yt-red">▶</span> Shorts</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {loading ? Array(12).fill(0).map((_,i)=><div key={i}><Sk className="w-full aspect-[9/16] rounded-xl"/><Sk className="h-3 w-3/4 mt-2 rounded"/></div>)
          : shorts.map(s=>(
            <div key={s.id} className="cursor-pointer group">
              <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-gray-100 dark:bg-yt-surface">
                <div className="w-full h-full flex items-center justify-center" style={{background:avatarColor(s.title)}}><span className="text-white/20 font-bold text-6xl select-none">{s.title[0]}</span></div>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent"/>
                <p className="absolute bottom-2.5 left-2.5 text-white text-xs font-medium">{fmtCount(s.views)} views</p>
                <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] font-medium px-1 py-0.5 rounded">{s.duration}</span>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20"><div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center"><span className="text-black text-lg ml-1">▶</span></div></div>
              </div>
              <p className="text-sm font-medium mt-2 line-clamp-2 text-gray-900 dark:text-yt-text">{s.title}</p>
              <p className="text-xs text-gray-500 dark:text-yt-text2 mt-0.5">{s.channel}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}
export default ShortsPage
