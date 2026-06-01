import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToHistory } from '../../store/slices/userDataSlice'
import { fmtCount, avatarColor } from '../../utils/helpers'
import Thumbnail from '../common/Thumbnail'
const VideoCard = ({ video }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const history = useSelector(s => s.userData.watchHistory)
  const watched = history.some(v => v.id === video.id)
  const go = () => { dispatch(addToHistory(video)); navigate(`/watch/${video.id}`, { state: { video } }) }
  return (
    <article className="cursor-pointer group animate-fade-in" onClick={go} role="button" tabIndex={0} onKeyDown={e=>e.key==='Enter'&&go()}>
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 bg-gray-100 dark:bg-yt-surface">
        <div className="w-full h-full transition-transform duration-300 group-hover:scale-105"><Thumbnail src={video.thumbnail} title={video.title} duration={video.duration} /></div>
        {watched && <span className="absolute top-2 left-2 bg-yt-blue text-white text-[10px] font-bold px-1.5 py-0.5 rounded">WATCHED</span>}
      </div>
      <div className="flex gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 cursor-pointer" style={{background:avatarColor(video.channel)}} onClick={e=>{e.stopPropagation();navigate(`/channel/${encodeURIComponent(video.channel)}`)}}>{video.channel[0]}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium leading-snug line-clamp-2 text-gray-900 dark:text-yt-text">{video.title}</h3>
          <p className="text-sm text-gray-500 dark:text-yt-text2 mt-0.5 hover:text-gray-800 dark:hover:text-yt-text cursor-pointer" onClick={e=>{e.stopPropagation();navigate(`/channel/${encodeURIComponent(video.channel)}`)}}>{video.channel}{video.verified&&<span className="ml-1 text-xs text-gray-400 dark:text-yt-text3">✓</span>}</p>
          <p className="text-sm text-gray-500 dark:text-yt-text2">{fmtCount(video.views)} views · {video.time}</p>
        </div>
      </div>
    </article>
  )
}
export default VideoCard
