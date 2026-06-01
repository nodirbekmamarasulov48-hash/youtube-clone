import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiPlus, FiList, FiPlay } from 'react-icons/fi'
import { createPlaylist } from '../store/slices/userDataSlice'
import toast from 'react-hot-toast'
const GRADS = ['from-red-500 to-orange-400','from-blue-500 to-cyan-400','from-purple-500 to-pink-400','from-green-500 to-teal-400','from-yellow-500 to-amber-400']
const PlaylistsPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(s => s.auth.user)
  const playlists = useSelector(s => s.userData.playlists)
  const [showNew, setShowNew] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  if(!user) return <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8 text-gray-500 dark:text-yt-text2"><FiList size={64} className="opacity-20"/><h2 className="text-xl font-semibold text-gray-900 dark:text-yt-text">Sign in to see playlists</h2><button className="btn-sub" onClick={()=>navigate('/auth')}>Sign in</button></div>
  const create = () => { if(!newTitle.trim()){toast.error('Enter a name');return}; dispatch(createPlaylist(newTitle.trim())); toast.success(`"${newTitle}" created!`); setNewTitle(''); setShowNew(false) }
  return (
    <div className="px-4 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-yt-text">Playlists</h1>
        <button className="btn-pill flex items-center gap-2" onClick={()=>setShowNew(s=>!s)}><FiPlus size={16}/> New playlist</button>
      </div>
      {showNew&&(
        <div className="mb-6 p-4 bg-gray-50 dark:bg-yt-surface rounded-xl border border-gray-200 dark:border-yt-border animate-fade-in">
          <input className="input-field mb-3" placeholder="Playlist name" value={newTitle} onChange={e=>setNewTitle(e.target.value)} onKeyDown={e=>e.key==='Enter'&&create()} autoFocus/>
          <div className="flex gap-2 justify-end"><button className="btn-pill" onClick={()=>setShowNew(false)}>Cancel</button><button className="btn-sub" onClick={create}>Create</button></div>
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {playlists.map((pl,i)=>(
          <div key={pl.id} className="cursor-pointer group rounded-xl overflow-hidden bg-gray-50 dark:bg-yt-surface hover:bg-gray-100 dark:hover:bg-yt-surface2 transition-all hover:-translate-y-0.5 duration-200">
            <div className={`aspect-video bg-gradient-to-br ${GRADS[i%GRADS.length]} relative flex items-center justify-center`}>
              <FiList size={32} className="text-white/40"/>
              <div className="absolute inset-y-0 right-0 w-10 bg-black/40 flex flex-col items-center justify-center text-white gap-1"><FiPlay size={12}/><span className="text-[10px] font-bold">{pl.videos.length}</span></div>
            </div>
            <div className="p-3"><p className="text-sm font-semibold text-gray-900 dark:text-yt-text line-clamp-1">{pl.title}</p><p className="text-xs text-gray-400 dark:text-yt-text3 mt-0.5">Updated {pl.updatedAt}</p><p className="text-xs text-yt-blue mt-1 font-medium">View full playlist</p></div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default PlaylistsPage
