import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToHistory } from '../../store/slices/userDataSlice'
import { fmtCount } from '../../utils/helpers'
import Thumbnail from '../common/Thumbnail'
const RecommendedVideo = ({ video }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const go = () => { dispatch(addToHistory(video)); navigate(`/watch/${video.id}`, { state: { video } }) }
  return (
    <div className="flex gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors" onClick={go} role="button" tabIndex={0} onKeyDown={e=>e.key==='Enter'&&go()}>
      <div className="w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-yt-surface"><Thumbnail src={video.thumbnail} title={video.title} duration={video.duration}/></div>
      <div className="flex-1 min-w-0 pt-0.5">
        <p className="text-sm font-medium leading-snug line-clamp-2 text-gray-900 dark:text-yt-text">{video.title}</p>
        <p className="text-xs text-gray-500 dark:text-yt-text2 mt-1">{video.channel}{video.verified&&<span className="ml-1 text-gray-400 dark:text-yt-text3">✓</span>}</p>
        <p className="text-xs text-gray-500 dark:text-yt-text2">{fmtCount(video.views)} views · {video.time}</p>
      </div>
    </div>
  )
}
export default RecommendedVideo
