import { useNavigate } from 'react-router-dom'
const NotFoundPage = () => {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-8 gap-4">
      <div className="text-8xl mb-2">📺</div>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-yt-text">404</h1>
      <p className="text-xl text-gray-500 dark:text-yt-text2">This page isn't available</p>
      <p className="text-sm text-gray-400 dark:text-yt-text3 max-w-sm">The link you followed may be broken or the page may have been removed.</p>
      <button className="btn-sub mt-2" onClick={()=>navigate('/')}>Go home</button>
    </div>
  )
}
export default NotFoundPage
