import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiTrash2, FiX, FiClock } from 'react-icons/fi'
import { removeFromHistory, clearHistory, addToHistory } from '../store/slices/userDataSlice'
import { fmtCount } from '../utils/helpers'
import Thumbnail from '../components/common/Thumbnail'
const HistoryPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const history = useSelector(s => s.userData.watchHistory)
  const open = v => { dispatch(addToHistory(v)); navigate(`/watch/${v.id}`,{state:{video:v}}) }
  return (
    <div className="max-w-4xl px-4 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-yt-text flex items-center gap-2"><FiClock size={24}/> Watch history</h1>
        {history.length>0&&<button className="flex items-center gap-2 text-sm text-gray-500 dark:text-yt-text2 hover:text-yt-red transition-colors" onClick={()=>dispatch(clearHistory())}><FiTrash2 size={16}/> Clear all</button>}
      </div>
      {history.length===0
        ? <div className="text-center py-24 text-gray-400 dark:text-yt-text3"><FiClock size={64} className="mx-auto mb-4 opacity-30"/><p className="text-xl font-medium mb-1">No watch history</p><p className="text-sm">Videos you watch will appear here.</p></div>
        : <div className="space-y-3">{history.map((v,i)=>(
            <div key={v.id+i} className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-yt-surface cursor-pointer group transition-colors" onClick={()=>open(v)}>
              <div className="w-40 sm:w-48 aspect-video rounded-lg overflow-hidden flex-shrink-0"><Thumbnail src={v.thumbnail} title={v.title} duration={v.duration}/></div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm sm:text-base line-clamp-2 text-gray-900 dark:text-yt-text">{v.title}</p>
                <p className="text-sm text-gray-500 dark:text-yt-text2 mt-1 hover:underline cursor-pointer" onClick={e=>{e.stopPropagation();navigate(`/channel/${encodeURIComponent(v.channel)}`)}}>{v.channel}</p>
                <p className="text-xs text-gray-400 dark:text-yt-text3 mt-0.5">{fmtCount(v.views)} views · {v.time}</p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 icon-btn flex-shrink-0 self-start transition-opacity" onClick={e=>{e.stopPropagation();dispatch(removeFromHistory(v.id))}} aria-label="Remove"><FiX size={18}/></button>
            </div>
          ))}</div>
      }
    </div>
  )
}
export default HistoryPage
