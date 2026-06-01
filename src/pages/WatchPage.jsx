import { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiThumbsUp, FiThumbsDown, FiShare2, FiDownload, FiMoreHorizontal, FiBell } from 'react-icons/fi'
import { toggleLike, toggleDislike, addToHistory, toggleSubscription } from '../store/slices/userDataSlice'
import { fetchVideoById, fetchRecommended } from '../services/api'
import { fmtCount, avatarColor } from '../utils/helpers'
import Thumbnail from '../components/common/Thumbnail'
import CommentsSection from '../components/video/CommentsSection'
import RecommendedVideo from '../components/video/RecommendedVideo'
import { WatchSkeleton } from '../components/common/Skeletons'
const WatchPage = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector(s => s.auth.user)
  const liked = useSelector(s => s.userData.likedVideos)
  const disliked = useSelector(s => s.userData.dislikedVideos)
  const subs = useSelector(s => s.userData.subscriptions)
  const [video, setVideo] = useState(location.state?.video||null)
  const [recs, setRecs] = useState([])
  const [loading, setLoading] = useState(!video)
  const [playing, setPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const isLiked = liked.some(v=>v.id===id)
  const isDisliked = disliked.some(v=>v.id===id)
  const isSubscribed = video&&subs.includes(video.channel)
  useEffect(()=>{
    window.scrollTo(0,0); setLoading(true); setPlaying(false)
    Promise.all([fetchVideoById(id),fetchRecommended(id)]).then(([v,r])=>{setVideo(v);setRecs(r);dispatch(addToHistory(v));setLoading(false)})
  },[id])
  if(loading) return <WatchSkeleton/>
  if(!video) return <p className="p-8 text-center text-gray-500">Video not found.</p>
  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 lg:px-6 py-4 max-w-[1800px] mx-auto">
      <div className="flex-1 min-w-0">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden cursor-pointer" onClick={()=>setPlaying(p=>!p)}>
          <Thumbnail src={video.thumbnail} title={video.title}/>
          {!playing&&<div className="absolute inset-0 flex items-center justify-center"><div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center text-white text-2xl hover:bg-black/80 transition-colors">▶</div></div>}
          <div className="absolute bottom-0 left-0 right-0"><div className="h-1 bg-white/20"><div className="h-full bg-yt-red transition-all duration-1000" style={{width:playing?'38%':'0%'}}/></div></div>
          <span className="absolute bottom-3 right-4 text-white text-xs font-medium">{video.duration}</span>
        </div>
        <h1 className="text-lg font-semibold mt-3 leading-snug text-gray-900 dark:text-yt-text">{video.title}</h1>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-3 pb-3 border-b border-gray-100 dark:border-yt-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold cursor-pointer flex-shrink-0" style={{background:avatarColor(video.channel)}} onClick={()=>navigate(`/channel/${encodeURIComponent(video.channel)}`)}>{video.channel[0]}</div>
            <div>
              <p className="font-semibold text-sm cursor-pointer hover:underline text-gray-900 dark:text-yt-text" onClick={()=>navigate(`/channel/${encodeURIComponent(video.channel)}`)}>{video.channel}{video.verified&&<span className="ml-1 text-gray-400 dark:text-yt-text3 text-xs">✓</span>}</p>
              <p className="text-xs text-gray-500 dark:text-yt-text2">{fmtCount(video.subscribers)} subscribers</p>
            </div>
            <button className={`btn-sub ml-2 ${isSubscribed?'subbed':''}`} onClick={()=>{if(!user)navigate('/auth');else dispatch(toggleSubscription(video.channel))}}>{isSubscribed?<><FiBell size={14}/> Subscribed</>:'Subscribe'}</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex rounded-full overflow-hidden bg-gray-100 dark:bg-yt-surface">
              <button className={`flex items-center gap-1.5 px-4 h-9 text-sm font-medium border-r border-gray-200 dark:border-yt-border hover:bg-gray-200 dark:hover:bg-white/10 transition-colors ${isLiked?'text-yt-blue':''}`} onClick={()=>{if(!user)navigate('/auth');else dispatch(toggleLike(video))}}><FiThumbsUp size={16}/>{fmtCount(video.likes+(isLiked?1:0))}</button>
              <button className={`flex items-center gap-1.5 px-3 h-9 text-sm font-medium hover:bg-gray-200 dark:hover:bg-white/10 transition-colors ${isDisliked?'text-yt-blue':''}`} onClick={()=>{if(!user)navigate('/auth');else dispatch(toggleDislike(video))}}><FiThumbsDown size={16}/></button>
            </div>
            <button className="btn-pill"><FiShare2 size={15}/> Share</button>
            <button className="btn-pill"><FiDownload size={15}/> Download</button>
            <button className="btn-pill"><FiMoreHorizontal size={15}/></button>
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-yt-surface rounded-xl p-3 mt-3 cursor-pointer" onClick={()=>setExpanded(e=>!e)}>
          <p className="text-sm text-gray-700 dark:text-yt-text2 font-medium mb-1">{fmtCount(video.views)} views · {video.time}</p>
          <p className={`text-sm text-gray-700 dark:text-yt-text whitespace-pre-line leading-relaxed ${expanded?'':'line-clamp-2'}`}>{video.description}</p>
          <span className="text-sm font-semibold text-gray-900 dark:text-yt-text">{expanded?'Show less':'...more'}</span>
        </div>
        <CommentsSection initialComments={video.comments} videoId={video.id}/>
      </div>
      <aside className="lg:w-96 flex-shrink-0">
        <h2 className="text-sm font-semibold mb-2 text-gray-500 dark:text-yt-text2">Up next</h2>
        <div className="space-y-1">{recs.map(v=><RecommendedVideo key={v.id} video={v}/>)}</div>
      </aside>
    </div>
  )
}
export default WatchPage
