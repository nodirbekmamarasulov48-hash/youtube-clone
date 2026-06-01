import { useState, useEffect, useCallback } from 'react'
import { useInView } from '../hooks'
import { fetchVideos } from '../services/api'
import VideoGrid from '../components/video/VideoGrid'
import CategoryChips from '../components/ui/CategoryChips'
const HomePage = () => {
  const [videos, setVideos] = useState([])
  const [category, setCat] = useState('All')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  useEffect(()=>{
    setLoading(true); setPage(1); setHasMore(true)
    fetchVideos({category,page:1}).then(({videos:v,hasMore:m})=>{setVideos(v);setHasMore(m);setLoading(false)})
  },[category])
  const loadMore = useCallback(()=>{
    if(!hasMore||loadingMore||loading) return
    setLoadingMore(true)
    fetchVideos({category,page:page+1}).then(({videos:v,hasMore:m})=>{setVideos(p=>[...p,...v]);setPage(p=>p+1);setHasMore(m);setLoadingMore(false)})
  },[hasMore,loadingMore,loading,page,category])
  const sentinelRef = useInView(loadMore)
  return (
    <div>
      <CategoryChips selected={category} onSelect={setCat}/>
      <VideoGrid videos={videos} loading={loading} skeletonCount={12}/>
      <div ref={sentinelRef} className="h-8"/>
      {loadingMore&&<VideoGrid loading skeletonCount={4}/>}
    </div>
  )
}
export default HomePage
