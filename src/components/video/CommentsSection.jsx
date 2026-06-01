import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fmtCount, avatarColor, genId } from '../../utils/helpers'
import Avatar from '../common/Avatar'
const CommentsSection = ({ initialComments=[], videoId }) => {
  const navigate = useNavigate()
  const user = useSelector(s => s.auth.user)
  const [comments, setComments] = useState(initialComments)
  const [text, setText] = useState('')
  const [focused, setFocused] = useState(false)
  const post = () => {
    if (!user) { navigate('/auth'); return }
    if (!text.trim()) return
    setComments(c => [{id:genId(),author:user.name,text:text.trim(),likes:0,time:'Just now'}, ...c])
    setText(''); setFocused(false)
  }
  return (
    <div className="mt-6">
      <h2 className="text-base font-semibold mb-4">{comments.length.toLocaleString()} Comments</h2>
      <div className="flex gap-3 mb-6">
        <Avatar name={user?.name||'G'} size={36}/>
        <div className="flex-1">
          <input className="w-full bg-transparent border-b border-gray-200 dark:border-yt-border text-sm py-2 outline-none focus:border-gray-800 dark:focus:border-yt-text placeholder-gray-400 dark:placeholder-yt-text3 text-gray-900 dark:text-yt-text transition-colors" placeholder="Add a comment…" value={text} onChange={e=>setText(e.target.value)} onFocus={()=>setFocused(true)} onKeyDown={e=>e.key==='Enter'&&post()}/>
          {(focused||text) && <div className="flex justify-end gap-2 mt-2"><button className="btn-pill text-xs" onClick={()=>{setText('');setFocused(false)}}>Cancel</button><button className="btn-pill bg-yt-blue text-white hover:opacity-90 text-xs" onClick={post}>Comment</button></div>}
        </div>
      </div>
      <div className="space-y-4">
        {comments.map(c=>(
          <div key={c.id} className="flex gap-3 animate-fade-in">
            <Avatar name={c.author} size={32}/>
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-1"><span className="text-sm font-semibold text-gray-900 dark:text-yt-text">@{c.author}</span><span className="text-xs text-gray-400 dark:text-yt-text3">{c.time}</span></div>
              <p className="text-sm text-gray-800 dark:text-yt-text leading-relaxed">{c.text}</p>
              <div className="flex items-center gap-1 mt-2">
                <button className="flex items-center gap-1 text-xs text-gray-500 dark:text-yt-text2 hover:text-gray-800 dark:hover:text-yt-text px-2 py-1 rounded transition-colors">👍 {c.likes>0&&fmtCount(c.likes)}</button>
                <button className="text-xs text-gray-500 dark:text-yt-text2 hover:text-gray-800 dark:hover:text-yt-text px-2 py-1 rounded transition-colors">👎</button>
                <button className="text-xs text-gray-500 dark:text-yt-text2 hover:text-gray-800 dark:hover:text-yt-text px-2 py-1 rounded font-medium transition-colors">Reply</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default CommentsSection
