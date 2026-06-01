import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiThumbsUp, FiPlay } from 'react-icons/fi'
import { toggleLike, addToHistory } from '../store/slices/userDataSlice'
import { fmtCount } from '../utils/helpers'
import Thumbnail from '../components/common/Thumbnail'
const LikedPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const liked = useSelector(s => s.userData.likedVideos)
  const user = useSelector(s => s.auth.user)
  const open = v => { dispatch(addToHistory(v)); navigate(`/watch/${v.id}`,{state:{video:v}}) }
  if(!user) return <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8"><FiThumbsUp size={64} className="opacity-20 text-gray-400"/><h2 className="text-xl font-semibold text-gray-900 dark:text-yt-text">Sign in to see liked videos</h2><button className="btn-sub" onClick={()=>navigate('/auth')}>Sign in</button></div>
  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 lg:px-8 py-6">
      <div className="lg:w-80 flex-shrink-0">
        <div className="bg-gray-50 dark:bg-yt-surface rounded-2xl p-5 lg:sticky lg:top-20">
          <div className="aspect-video rounded-xl bg-gradient-to-br from-yt-blue/80 to-purple-600 flex items-center justify-center mb-4"><FiThumbsUp size={48} className="text-white/80"/></div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-yt-text">Liked videos</h1>
          <p className="text-sm text-gray-500 dark:text-yt-text2 mt-1">{user.name} · {liked.length} videos</p>
          {liked.length>0&&<button className="btn-sub w-full mt-4 justify-center gap-2" onClick={()=>open(liked[0])}><FiPlay size={16}/> Play all</button>}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        {liked.length===0
          ? <div className="text-center py-24 text-gray-400 dark:text-yt-text3"><FiThumbsUp size={64} className="mx-auto mb-4 opacity-20"/><p className="text-xl font-medium mb-1">No liked videos yet</p><p className="text-sm">Videos you like will appear here.</p></div>
          : <div className="space-y-2">{liked.map((v,i)=>(
              <div key={v.id} className="flex gap-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-yt-surface cursor-pointer group transition-colors items-center" onClick={()=>open(v)}>
                <span className="text-sm text-gray-400 dark:text-yt-text3 w-6 text-center flex-shrink-0">{i+1}</span>
                <div className="w-32 sm:w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0"><Thumbnail src={v.thumbnail} title={v.title} duration={v.duration}/></div>
                <div className="flex-1 min-w-0"><p className="text-sm font-medium line-clamp-2 text-gray-900 dark:text-yt-text">{v.title}</p><p className="text-xs text-gray-500 dark:text-yt-text2 mt-0.5">{v.channel} · {v.duration}</p></div>
                <button className="opacity-0 group-hover:opacity-100 icon-btn flex-shrink-0 transition-opacity text-gray-400 hover:text-yt-red" onClick={e=>{e.stopPropagation();dispatch(toggleLike(v))}} title="Unlike">✕</button>
              </div>
            ))}</div>
        }
      </div>
    </div>
  )
}
export default LikedPage
