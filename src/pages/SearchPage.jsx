import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToHistory } from '../store/slices/userDataSlice'
import { searchVideos } from '../services/api'
import { fmtCount, avatarColor } from '../utils/helpers'
import Thumbnail from '../components/common/Thumbnail'
import { SearchSkeleton } from '../components/common/Skeletons'
const FILTERS = ['All','Upload date','Type','Duration','Features','Sort by']
const SearchPage = () => {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const q = params.get('q')||''
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('All')
  useEffect(()=>{if(!q)return;setLoading(true);searchVideos(q).then(d=>{setResults(d);setLoading(false)})},[q])
  const open = video => { dispatch(addToHistory(video)); navigate(`/watch/${video.id}`,{state:{video}}) }
  return (
    <div className="px-4 lg:px-8 py-4 max-w-5xl">
      <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
        {FILTERS.map(f=><button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1.5 rounded-lg text-sm border whitespace-nowrap transition-all ${filter===f?'bg-gray-900 text-white border-gray-900 dark:bg-yt-text dark:text-yt-dark dark:border-yt-text':'border-gray-200 dark:border-yt-border text-gray-700 dark:text-yt-text hover:bg-gray-100 dark:hover:bg-yt-surface'}`}>{f}</button>)}
      </div>
      {q&&!loading&&<p className="text-sm text-gray-500 dark:text-yt-text2 mb-4">About {results.length.toLocaleString()} results for "<strong>{q}</strong>"</p>}
      <div>
        {loading ? Array(6).fill(0).map((_,i)=><SearchSkeleton key={i}/>)
          : results.map(video=>(
            <div key={video.id} className="flex gap-4 py-4 border-b border-gray-100 dark:border-yt-border cursor-pointer group" onClick={()=>open(video)}>
              <div className="w-64 sm:w-80 aspect-video rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-yt-surface"><Thumbnail src={video.thumbnail} title={video.title} duration={video.duration}/></div>
              <div className="flex-1 min-w-0 pt-1">
                <h3 className="text-base sm:text-lg font-normal line-clamp-2 text-gray-900 dark:text-yt-text group-hover:text-yt-blue transition-colors">{video.title}</h3>
                <p className="text-xs text-gray-400 dark:text-yt-text3 mt-1 mb-2">{fmtCount(video.views)} views · {video.time} · {video.duration}</p>
                <div className="flex items-center gap-2 mb-2"><div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{background:avatarColor(video.channel)}}>{video.channel[0]}</div><span className="text-xs text-gray-500 dark:text-yt-text2">{video.channel}{video.verified&&<span className="ml-1 text-gray-400">✓</span>}</span></div>
                <p className="text-sm text-gray-500 dark:text-yt-text2 line-clamp-2 hidden sm:block">{video.description.split('\n')[0]}</p>
              </div>
            </div>
          ))
        }
        {!loading&&results.length===0&&q&&<div className="text-center py-20 text-gray-400 dark:text-yt-text3"><p className="text-5xl mb-4">🔍</p><p className="text-lg font-medium">No results for "{q}"</p></div>}
      </div>
    </div>
  )
}
export default SearchPage
