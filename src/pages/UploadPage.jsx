import { useState, useRef } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiUploadCloud, FiFilm, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'
const UploadPage = () => {
  const user = useSelector(s => s.auth.user)
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const [step, setStep] = useState(0)
  const [publishing, setPub] = useState(false)
  const [form, setForm] = useState({title:'',description:'',tags:'',privacy:'Public',thumb:0})
  if(!user) return <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8"><FiFilm size={64} className="opacity-30 text-gray-400"/><h2 className="text-xl font-semibold text-gray-900 dark:text-yt-text">Sign in to upload</h2><button className="btn-sub" onClick={()=>navigate('/auth')}>Sign in</button></div>
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}))
  const publish = () => { if(!form.title.trim()){toast.error('Title is required');return}; setPub(true); setTimeout(()=>{setPub(false);setStep(2)},1800) }
  if(step===2) return <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8 animate-fade-in"><div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"><FiCheck size={40} className="text-green-500"/></div><h2 className="text-2xl font-bold text-gray-900 dark:text-yt-text">Video uploaded!</h2><p className="text-gray-500 dark:text-yt-text2 text-center max-w-sm">Your video is processing and will be available shortly.</p><button className="btn-sub" onClick={()=>navigate('/')}>Go home</button></div>
  if(step===1) return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-yt-text">Video details</h1>
      <div className="mb-4"><label className="block text-sm font-medium text-gray-700 dark:text-yt-text2 mb-2">Title <span className="text-yt-red">*</span></label><input className="input-field" placeholder="Add a title…" value={form.title} onChange={set('title')} maxLength={100}/><p className="text-xs text-right text-gray-400 mt-1">{form.title.length}/100</p></div>
      <div className="mb-4"><label className="block text-sm font-medium text-gray-700 dark:text-yt-text2 mb-2">Description</label><textarea className="input-field min-h-[120px] resize-y" placeholder="Tell viewers about your video…" value={form.description} onChange={set('description')}/></div>
      <div className="mb-4"><label className="block text-sm font-medium text-gray-700 dark:text-yt-text2 mb-2">Thumbnail</label><div className="grid grid-cols-3 gap-2">{[0,1,2].map(i=><div key={i} className={`aspect-video rounded-lg cursor-pointer border-2 transition-colors flex items-center justify-center text-white/30 font-bold text-xl ${form.thumb===i?'border-yt-blue':'border-transparent'}`} style={{background:['#e53e3e','#3182ce','#38a169'][i]}} onClick={()=>setForm(f=>({...f,thumb:i}))}>▶</div>)}</div></div>
      <div className="mb-4"><label className="block text-sm font-medium text-gray-700 dark:text-yt-text2 mb-2">Tags</label><input className="input-field" placeholder="coding, react, tutorial" value={form.tags} onChange={set('tags')}/></div>
      <div className="mb-6"><label className="block text-sm font-medium text-gray-700 dark:text-yt-text2 mb-2">Visibility</label><select className="input-field" value={form.privacy} onChange={set('privacy')}><option>Public</option><option>Unlisted</option><option>Private</option></select></div>
      <div className="flex justify-end gap-3"><button className="btn-pill" onClick={()=>setStep(0)}>Back</button><button className="btn-sub flex items-center gap-2" onClick={publish} disabled={publishing}>{publishing&&<span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full"/>}{publishing?'Publishing…':'Publish'}</button></div>
    </div>
  )
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-yt-text">Upload video</h1>
      <p className="text-gray-500 dark:text-yt-text2 text-sm mb-8">Share your content with the world</p>
      <input ref={fileRef} type="file" accept="video/*" className="hidden" onChange={()=>setStep(1)}/>
      <div className="border-2 border-dashed border-gray-300 dark:border-yt-border rounded-2xl p-16 text-center cursor-pointer hover:border-yt-blue hover:bg-yt-blue/5 transition-all" onClick={()=>fileRef.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();setStep(1)}}>
        <FiUploadCloud size={64} className="mx-auto mb-4 text-gray-300 dark:text-yt-text3"/>
        <p className="text-lg font-semibold text-gray-800 dark:text-yt-text mb-2">Drag and drop video files to upload</p>
        <p className="text-sm text-gray-400 dark:text-yt-text3 mb-6">Your videos will be private until you publish them.</p>
        <button className="bg-yt-blue text-white px-6 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity">Select files</button>
        <p className="text-xs text-gray-400 dark:text-yt-text3 mt-4">MP4, MOV, AVI, WMV, MKV up to 128 GB</p>
      </div>
    </div>
  )
}
export default UploadPage
