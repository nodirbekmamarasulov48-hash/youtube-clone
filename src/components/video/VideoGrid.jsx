import VideoCard from './VideoCard'
import { VideoCardSkeleton } from '../common/Skeletons'
const VideoGrid = ({ videos=[], loading=false, skeletonCount=12 }) => {
  const cls = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 lg:p-6'
  if (loading) return <div className={cls}>{Array(skeletonCount).fill(0).map((_,i)=><VideoCardSkeleton key={i}/>)}</div>
  return <div className={cls}>{videos.map(v=><VideoCard key={v.id} video={v}/>)}</div>
}
export default VideoGrid
